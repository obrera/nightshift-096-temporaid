import { CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react'

import type { RotationMetadata } from '@/temporaid/util/temporaid-model'

import { Badge } from '@/core/ui/badge'
import { Button } from '@/core/ui/button'
import { Input } from '@/core/ui/input'
import { Label } from '@/core/ui/label'

export function TempoRaidUiAssetConsole({
  assetAddress,
  isChecking,
  mediaUrl,
  metadata,
  metadataUrl,
  setVerifierInput,
  verifierInput,
  verifierOutput,
  verifyAsset,
}: {
  assetAddress?: string
  isChecking: boolean
  mediaUrl: string
  metadata: RotationMetadata
  metadataUrl: string
  setVerifierInput: (value: string) => void
  verifierInput: string
  verifierOutput?: string
  verifyAsset: () => void
}) {
  return (
    <section className="rounded-lg border border-slate-700/80 bg-slate-950/70 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-50">Asset / Metadata Console</h2>
          <p className="text-xs text-slate-400">First-party SVG media, JSON attributes, and verifier controls.</p>
        </div>
        <Badge variant="secondary">MPL Core devnet</Badge>
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="rounded-md border border-slate-800 bg-black/30 p-3">
          <img
            alt="Live TempoRaid rotation badge"
            className="aspect-[5/3] w-full rounded-md object-cover"
            src={mediaUrl}
          />
          <div className="mt-3 grid gap-2 text-xs text-slate-300">
            <a
              className="inline-flex items-center gap-2 break-all text-cyan-300"
              href={mediaUrl}
              rel="noreferrer"
              target="_blank"
            >
              <ExternalLink className="size-3" />
              {mediaUrl}
            </a>
            <a
              className="inline-flex items-center gap-2 break-all text-cyan-300"
              href={metadataUrl}
              rel="noreferrer"
              target="_blank"
            >
              <ExternalLink className="size-3" />
              {metadataUrl}
            </a>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-md border border-slate-800 bg-slate-900/70 p-3">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-100">
              <CheckCircle2 className="size-4 text-cyan-300" />
              Metadata JSON
            </div>
            <pre className="max-h-72 overflow-auto rounded bg-black/40 p-3 text-[0.68rem] leading-relaxed text-slate-300">
              {JSON.stringify(metadata, null, 2)}
            </pre>
          </div>

          <div className="rounded-md border border-slate-800 bg-slate-900/70 p-3">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-100">
              <ShieldCheck className="size-4 text-emerald-300" />
              Operator / Verifier
            </div>
            <Label className="text-[0.65rem] text-slate-500 uppercase">Asset address</Label>
            <div className="mt-1 flex gap-2">
              <Input
                className="bg-slate-950"
                onChange={(event) => setVerifierInput(event.target.value)}
                placeholder={assetAddress ?? 'Mint or paste an asset address to verify'}
                value={verifierInput}
              />
              <Button disabled={isChecking || !verifierInput.trim()} onClick={verifyAsset} variant="secondary">
                Verify
              </Button>
            </div>
            <div className="mt-3 min-h-10 rounded border border-slate-800 bg-black/30 p-3 text-xs text-slate-300">
              {verifierOutput ?? 'Verifier will fetch MPL Core asset owner, update authority, and URI.'}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
