export interface Discipline {
  id: DisciplineId
  kit: string
  name: string
  resource: string
  riskBias: number
  shieldBias: number
  tempo: number
}

export type DisciplineId = 'chronowarden' | 'ion-duelist' | 'voidbreaker'

export interface RotationMetadata {
  attributes: Array<{ trait_type: string; value: number | string }>
  description: string
  image: string
  name: string
  properties: {
    category: string
    files: Array<{ type: string; uri: string }>
    service: string
  }
  symbol: string
}

export interface SimulationEvent {
  combo: string
  damage: number
  phase: string
  resource: number
  risk: number
  shield: number
  skill: string
  time: number
}

export interface SimulationResult {
  comboWindows: string[]
  damage: number
  events: SimulationEvent[]
  risk: number
  shield: number
}

export interface SkillCard {
  cast: number
  combo: string
  cooldown: number
  cost: number
  damage: number
  id: string
  name: string
  phase: 'any' | 'breach' | 'execute' | 'surge'
  resource: number
  risk: number
  shield: number
}

export interface TimelineSlot {
  id: string
  skillId: string
  time: number
}

export interface ValidationIssue {
  message: string
  severity: 'error' | 'warning'
  slotId: string
}

export const DISCIPLINES: Discipline[] = [
  {
    id: 'voidbreaker',
    kit: 'Burst windows, armor fracture, high risk refund loops',
    name: 'Voidbreaker Marauder',
    resource: 'Rage',
    riskBias: 7,
    shieldBias: 2,
    tempo: 94,
  },
  {
    id: 'chronowarden',
    kit: 'Phase padding, shields, cooldown rewind lanes',
    name: 'Chronowarden Sentinel',
    resource: 'Focus',
    riskBias: 3,
    shieldBias: 9,
    tempo: 78,
  },
  {
    id: 'ion-duelist',
    kit: 'Fast combo chains, volatile finishers, shield pierce',
    name: 'Ion Duelist',
    resource: 'Charge',
    riskBias: 5,
    shieldBias: 5,
    tempo: 108,
  },
]

export const SKILLS: SkillCard[] = [
  {
    cast: 1,
    combo: 'Open',
    cooldown: 5,
    cost: 18,
    damage: 720,
    id: 'rend-vector',
    name: 'Rend Vector',
    phase: 'breach',
    resource: 10,
    risk: 7,
    shield: 0,
  },
  {
    cast: 2,
    combo: 'Guard',
    cooldown: 8,
    cost: 10,
    damage: 410,
    id: 'aegis-loop',
    name: 'Aegis Loop',
    phase: 'any',
    resource: 6,
    risk: -5,
    shield: 26,
  },
  {
    cast: 1,
    combo: 'Combo',
    cooldown: 6,
    cost: 22,
    damage: 860,
    id: 'pulse-lance',
    name: 'Pulse Lance',
    phase: 'surge',
    resource: 12,
    risk: 8,
    shield: -4,
  },
  {
    cast: 2,
    combo: 'Control',
    cooldown: 10,
    cost: 16,
    damage: 560,
    id: 'phase-snare',
    name: 'Phase Snare',
    phase: 'breach',
    resource: 8,
    risk: -2,
    shield: 12,
  },
  {
    cast: 1,
    combo: 'Combo',
    cooldown: 7,
    cost: 24,
    damage: 940,
    id: 'ion-riposte',
    name: 'Ion Riposte',
    phase: 'surge',
    resource: 13,
    risk: 10,
    shield: 0,
  },
  {
    cast: 2,
    combo: 'Burn',
    cooldown: 11,
    cost: 30,
    damage: 1280,
    id: 'starfall-cleave',
    name: 'Starfall Cleave',
    phase: 'execute',
    resource: 16,
    risk: 13,
    shield: -8,
  },
  {
    cast: 1,
    combo: 'Guard',
    cooldown: 6,
    cost: 12,
    damage: 500,
    id: 'tempo-feint',
    name: 'Tempo Feint',
    phase: 'any',
    resource: 14,
    risk: -4,
    shield: 8,
  },
  {
    cast: 3,
    combo: 'Burn',
    cooldown: 14,
    cost: 36,
    damage: 1510,
    id: 'breaker-nova',
    name: 'Breaker Nova',
    phase: 'execute',
    resource: 20,
    risk: 16,
    shield: -12,
  },
]

export const DEFAULT_TIMELINE: TimelineSlot[] = [
  { id: 'slot-00', skillId: 'rend-vector', time: 0 },
  { id: 'slot-01', skillId: 'phase-snare', time: 4 },
  { id: 'slot-02', skillId: 'aegis-loop', time: 8 },
  { id: 'slot-03', skillId: 'pulse-lance', time: 13 },
  { id: 'slot-04', skillId: 'ion-riposte', time: 19 },
  { id: 'slot-05', skillId: 'starfall-cleave', time: 26 },
]

export function getDiscipline(id: DisciplineId) {
  return DISCIPLINES.find((discipline) => discipline.id === id) ?? DISCIPLINES[0]
}

export function getPhaseAt(time: number) {
  if (time < 12) return 'breach'
  if (time < 24) return 'surge'
  return 'execute'
}

export function getSkill(id: string) {
  return SKILLS.find((skill) => skill.id === id) ?? SKILLS[0]
}
