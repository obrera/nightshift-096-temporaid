import { RefreshCw, RotateCcw } from 'lucide-react'

import { Badge } from '@/core/ui/badge'
import { Button } from '@/core/ui/button'
import { Input } from '@/core/ui/input'
import { Label } from '@/core/ui/label'
import { SelectNative } from '@/temporaid/ui/temporaid-ui-native-select'
import { getPhaseAt, getSkill, SKILLS, type TimelineSlot, type ValidationIssue } from '@/temporaid/util/temporaid-model'

export function TempoRaidUiTimelineBuilder({
  randomize,
  reset,
  setSlotSkill,
  setSlotTime,
  timeline,
  validation,
}: {
  randomize: () => void
  reset: () => void
  setSlotSkill: (slotId: string, skillId: string) => void
  setSlotTime: (slotId: string, time: number) => void
  timeline: TimelineSlot[]
  validation: ValidationIssue[]
}) {
  return (
    <section className="rounded-lg border border-slate-700/80 bg-slate-950/70 p-4 shadow-2xl shadow-cyan-950/20">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-50">Combat Timeline Builder</h2>
          <p className="text-xs text-slate-400">
            Six wallet-mintable timed slots with phase, resource, and cooldown checks.
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={randomize} variant="secondary">
            <RefreshCw />
            Randomize
          </Button>
          <Button onClick={reset} variant="outline">
            <RotateCcw />
            Reset
          </Button>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto pb-2">
        <div className="relative min-w-[820px]">
          <div className="absolute top-20 right-4 left-4 h-2 rounded-full bg-slate-800" />
          <div className="grid grid-cols-6 gap-3">
            {timeline.map((slot) => {
              const skill = getSkill(slot.skillId)
              const slotIssues = validation.filter((issue) => issue.slotId === slot.id)
              return (
                <article className="relative z-10 rounded-lg border border-slate-700 bg-slate-900 p-3" key={slot.id}>
                  <div className="mb-3 flex items-center justify-between">
                    <Badge variant="outline">{slot.time}s</Badge>
                    <Badge
                      variant={slotIssues.some((issue) => issue.severity === 'error') ? 'destructive' : 'secondary'}
                    >
                      {getPhaseAt(slot.time)}
                    </Badge>
                  </div>
                  <Label className="text-[0.65rem] text-slate-500 uppercase">Skill</Label>
                  <SelectNative onChange={(event) => setSlotSkill(slot.id, event.target.value)} value={slot.skillId}>
                    {SKILLS.map((availableSkill) => (
                      <option key={availableSkill.id} value={availableSkill.id}>
                        {availableSkill.name}
                      </option>
                    ))}
                  </SelectNative>
                  <Label className="mt-3 text-[0.65rem] text-slate-500 uppercase">Time</Label>
                  <Input
                    className="mt-1 bg-slate-950"
                    max={34}
                    min={0}
                    onChange={(event) => setSlotTime(slot.id, Number(event.target.value))}
                    type="number"
                    value={slot.time}
                  />
                  <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[0.65rem] text-slate-400">
                    <span>DMG {skill.damage}</span>
                    <span>CD {skill.cooldown}s</span>
                    <span>Cost {skill.cost}</span>
                  </div>
                  <div className="mt-3 min-h-8 text-[0.65rem] text-amber-300">
                    {slotIssues.map((issue) => (
                      <div key={issue.message}>{issue.message}</div>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
