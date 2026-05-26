import { Badge } from '@/core/ui/badge'
import { Button } from '@/core/ui/button'
import { cn } from '@/core/util/utils'
import { type DisciplineId, DISCIPLINES } from '@/temporaid/util/temporaid-model'

export function TempoRaidUiDisciplineSelect({
  disciplineId,
  setDiscipline,
}: {
  disciplineId: DisciplineId
  setDiscipline: (discipline: DisciplineId) => void
}) {
  return (
    <section className="grid gap-3 lg:grid-cols-3">
      {DISCIPLINES.map((discipline) => (
        <Button
          className={cn(
            'h-auto min-h-28 flex-col items-start justify-start gap-2 border-cyan-400/10 bg-slate-950/80 p-4 text-left whitespace-normal hover:bg-slate-900',
            discipline.id === disciplineId && 'border-cyan-300 bg-cyan-950/40 text-cyan-50',
          )}
          key={discipline.id}
          onClick={() => setDiscipline(discipline.id)}
          variant="outline"
        >
          <span className="text-sm font-semibold">{discipline.name}</span>
          <span className="text-xs text-slate-400">{discipline.kit}</span>
          <span className="flex gap-2">
            <Badge variant="outline">{discipline.resource}</Badge>
            <Badge variant="secondary">Tempo {discipline.tempo}</Badge>
          </span>
        </Button>
      ))}
    </section>
  )
}
