import { Activity, Shield, Swords, TriangleAlert } from 'lucide-react'

import type { SimulationResult } from '@/temporaid/util/temporaid-model'

import { Badge } from '@/core/ui/badge'
import { Button } from '@/core/ui/button'

export function TempoRaidUiSimulator({
  result,
  runSimulation,
}: {
  result: SimulationResult
  runSimulation: () => void
}) {
  return (
    <section className="rounded-lg border border-slate-700/80 bg-slate-950/70 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-50">Raid Simulator</h2>
          <p className="text-xs text-slate-400">Deterministic boss phases from the current timeline.</p>
        </div>
        <Button onClick={runSimulation}>
          <Activity />
          Run
        </Button>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Metric icon={<Swords />} label="Damage" value={result.damage.toLocaleString()} />
        <Metric icon={<Shield />} label="Shield" value={String(result.shield)} />
        <Metric icon={<TriangleAlert />} label="Risk" value={String(result.risk)} />
        <Metric icon={<Activity />} label="Combos" value={String(result.comboWindows.length)} />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {(result.comboWindows.length ? result.comboWindows : ['No linked combo window']).map((combo) => (
          <Badge key={combo} variant="outline">
            {combo}
          </Badge>
        ))}
      </div>

      <div className="mt-5 max-h-72 overflow-auto rounded-md border border-slate-800 bg-black/30">
        {result.events.map((event) => (
          <div
            className="grid grid-cols-[3rem_1fr] gap-3 border-b border-slate-800 p-3 text-xs last:border-b-0"
            key={`${event.time}-${event.skill}`}
          >
            <span className="font-mono text-cyan-300">{event.time}s</span>
            <div className="min-w-0">
              <div className="font-medium text-slate-100">
                {event.skill} hit {event.damage.toLocaleString()} during {event.phase}
              </div>
              <div className="mt-1 text-slate-400">
                {event.combo} | resource {event.resource} | shield {event.shield} | risk {event.risk}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-md border border-slate-800 bg-slate-900/80 p-3">
      <div className="flex items-center gap-2 text-slate-400">
        {icon}
        <span className="text-[0.65rem] uppercase">{label}</span>
      </div>
      <div className="mt-2 text-lg font-semibold text-slate-50">{value}</div>
    </div>
  )
}
