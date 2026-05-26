import { simulateRotation } from './temporaid-engine'
import {
  DEFAULT_TIMELINE,
  type DisciplineId,
  getDiscipline,
  getSkill,
  type RotationMetadata,
  type TimelineSlot,
} from './temporaid-model'

export function createMetadata(
  disciplineId: DisciplineId,
  timeline: TimelineSlot[],
  baseUrl: string,
): RotationMetadata {
  const discipline = getDiscipline(disciplineId)
  const result = simulateRotation(disciplineId, timeline)
  const query = createRotationQuery(disciplineId, timeline)
  const image = `${baseUrl}/media/temporaid.svg?${query}`

  return {
    attributes: [
      { trait_type: 'Build', value: '096' },
      { trait_type: 'Discipline', value: discipline.name },
      { trait_type: 'Total Damage', value: result.damage },
      { trait_type: 'Shield Remaining', value: result.shield },
      { trait_type: 'Risk Score', value: result.risk },
      { trait_type: 'Skill Slots', value: timeline.length },
      { trait_type: 'Combo Windows', value: result.comboWindows.join(', ') || 'None' },
    ],
    description:
      'TempoRaid build 096 rotation badge: a wallet-signed MPL Core devnet asset generated from a deterministic Solana raid timeline.',
    image,
    name: `TempoRaid 096 - ${discipline.name}`,
    properties: {
      category: 'image',
      files: [{ type: 'image/svg+xml', uri: image }],
      service: 'temporaid096',
    },
    symbol: 'TR096',
  }
}

export function createRotationQuery(discipline: DisciplineId, timeline: TimelineSlot[]) {
  const searchParams = new URLSearchParams()
  searchParams.set('discipline', discipline)
  searchParams.set('skills', timeline.map((slot) => slot.skillId).join(','))
  searchParams.set('times', timeline.map((slot) => String(slot.time)).join(','))
  return searchParams.toString()
}

export function renderRotationSvg(disciplineId: DisciplineId, timeline: TimelineSlot[]) {
  const discipline = getDiscipline(disciplineId)
  const result = simulateRotation(disciplineId, timeline)
  const slots = [...timeline].sort((left, right) => left.time - right.time)

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="720" viewBox="0 0 1200 720" role="img" aria-label="TempoRaid rotation badge">
  <rect width="1200" height="720" fill="#06080d"/>
  <rect x="42" y="42" width="1116" height="636" rx="24" fill="#101722" stroke="#38d8b8" stroke-width="3"/>
  <text x="80" y="118" fill="#f7fbff" font-family="Arial, sans-serif" font-size="48" font-weight="700">TempoRaid 096</text>
  <text x="80" y="164" fill="#91a7ba" font-family="Arial, sans-serif" font-size="26">${escapeSvg(discipline.name)} | ${escapeSvg(discipline.resource)} rotation</text>
  <text x="870" y="104" fill="#38d8b8" font-family="Arial, sans-serif" font-size="26" font-weight="700">DMG ${result.damage}</text>
  <text x="870" y="144" fill="#ffcd6a" font-family="Arial, sans-serif" font-size="22">Shield ${result.shield} | Risk ${result.risk}</text>
  <line x1="92" y1="302" x2="1108" y2="302" stroke="#2d4158" stroke-width="8" stroke-linecap="round"/>
  ${slots.map((slot, index) => renderSlot(slot, index)).join('\n  ')}
  <text x="80" y="610" fill="#c7d7e8" font-family="Arial, sans-serif" font-size="24">${escapeSvg(result.comboWindows.join(' / ') || 'No combo chain')}</text>
  <text x="80" y="650" fill="#6f8194" font-family="Arial, sans-serif" font-size="18">Wallet-signed MPL Core devnet metadata: /api/metadata/temporaid.json</text>
</svg>`
}

export function rotationFromSearchParams(searchParams: URLSearchParams) {
  const discipline = (searchParams.get('discipline') ?? 'voidbreaker') as DisciplineId
  const skills = (searchParams.get('skills') ?? DEFAULT_TIMELINE.map((slot) => slot.skillId).join(',')).split(',')
  const times = (searchParams.get('times') ?? DEFAULT_TIMELINE.map((slot) => String(slot.time)).join(',')).split(',')
  const timeline = DEFAULT_TIMELINE.map((slot, index) => ({
    ...slot,
    skillId: skills[index] ?? slot.skillId,
    time: Number(times[index] ?? slot.time),
  }))

  return { discipline, timeline }
}

function escapeSvg(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

function renderSlot(slot: TimelineSlot, index: number) {
  const skill = getSkill(slot.skillId)
  const x = 110 + Math.min(980, slot.time * 30)
  const y = index % 2 === 0 ? 238 : 346
  return `<g>
    <line x1="${x}" y1="302" x2="${x}" y2="${y + 16}" stroke="#38d8b8" stroke-width="3"/>
    <rect x="${x - 82}" y="${y}" width="164" height="72" rx="12" fill="#172637" stroke="#526e89"/>
    <text x="${x}" y="${y + 28}" text-anchor="middle" fill="#f7fbff" font-family="Arial, sans-serif" font-size="17" font-weight="700">${escapeSvg(skill.name)}</text>
    <text x="${x}" y="${y + 54}" text-anchor="middle" fill="#91a7ba" font-family="Arial, sans-serif" font-size="15">${slot.time}s | ${skill.combo}</text>
  </g>`
}
