import {
  DEFAULT_TIMELINE,
  type DisciplineId,
  getDiscipline,
  getPhaseAt,
  getSkill,
  type SimulationEvent,
  type SimulationResult,
  type TimelineSlot,
  type ValidationIssue,
} from './temporaid-model'

export function randomizeTimeline(seed = Date.now()): TimelineSlot[] {
  let cursor = seed % 8
  return DEFAULT_TIMELINE.map((slot, index) => {
    cursor = (cursor * 17 + 11) % 97
    return {
      ...slot,
      skillId: [
        'rend-vector',
        'aegis-loop',
        'pulse-lance',
        'phase-snare',
        'ion-riposte',
        'starfall-cleave',
        'tempo-feint',
        'breaker-nova',
      ][(cursor + index) % 8],
      time: Math.min(32, index * 5 + (cursor % 3)),
    }
  })
}

export function simulateRotation(disciplineId: DisciplineId, timeline: TimelineSlot[]): SimulationResult {
  const discipline = getDiscipline(disciplineId)
  let resource = 52 + Math.round(discipline.tempo / 12)
  let shield = discipline.shieldBias * 4
  let risk = discipline.riskBias
  let damage = 0
  const comboHits = new Map<string, number>()
  const events: SimulationEvent[] = []

  for (const slot of [...timeline].sort((left, right) => left.time - right.time)) {
    const skill = getSkill(slot.skillId)
    const phase = getPhaseAt(slot.time)
    const phaseBonus = skill.phase === phase ? 1.18 : skill.phase === 'any' ? 1 : 0.84
    const comboCount = (comboHits.get(skill.combo) ?? 0) + 1
    comboHits.set(skill.combo, comboCount)
    const comboBonus = comboCount > 1 ? 1 + Math.min(comboCount, 4) * 0.06 : 1
    const resourcePressure = resource < skill.cost ? 0.82 : 1
    const eventDamage = Math.round(skill.damage * phaseBonus * comboBonus * resourcePressure)

    resource = Math.max(0, resource + skill.resource - skill.cost + (phase === 'execute' ? 3 : 0))
    shield = Math.max(0, shield + skill.shield - (phase === 'surge' ? 4 : 2))
    risk = Math.max(0, risk + skill.risk + (resource < 18 ? 6 : 0) - Math.round(shield / 30))
    damage += eventDamage

    events.push({
      combo: comboCount > 1 ? `${skill.combo} x${comboCount}` : skill.combo,
      damage: eventDamage,
      phase,
      resource,
      risk,
      shield,
      skill: skill.name,
      time: slot.time,
    })
  }

  return {
    comboWindows: [...comboHits.entries()]
      .filter(([, count]) => count > 1)
      .map(([combo, count]) => `${combo} chain x${count}`),
    damage,
    events,
    risk,
    shield,
  }
}

export function validateTimeline(timeline: TimelineSlot[]): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const lastCastBySkill = new Map<string, number>()
  let resource = 50

  for (const slot of [...timeline].sort((left, right) => left.time - right.time)) {
    const skill = getSkill(slot.skillId)
    const phase = getPhaseAt(slot.time)
    const previous = lastCastBySkill.get(skill.id)
    resource += skill.resource - skill.cost

    if (previous !== undefined && slot.time - previous < skill.cooldown) {
      issues.push({
        message: `${skill.name} cooldown needs ${skill.cooldown}s`,
        severity: 'error',
        slotId: slot.id,
      })
    }
    if (skill.phase !== 'any' && skill.phase !== phase) {
      issues.push({
        message: `${skill.name} is tuned for ${skill.phase}, not ${phase}`,
        severity: 'warning',
        slotId: slot.id,
      })
    }
    if (resource < 0) {
      issues.push({
        message: `${skill.name} overdraws resource by ${Math.abs(resource)}`,
        severity: 'error',
        slotId: slot.id,
      })
      resource = 0
    }
    lastCastBySkill.set(skill.id, slot.time)
  }

  return issues
}
