import { type UiWalletAccount, useWalletUi } from '@wallet-ui/react'
import { useMemo, useState } from 'react'
import { toast } from 'sonner'

import { useSolanaClient } from '@/solana/data-access/use-solana-client'
import { type TempoRaidMintResult, useTempoRaidMint } from '@/temporaid/data-access/use-temporaid-mint'
import { useTempoRaidVerifier } from '@/temporaid/data-access/use-temporaid-verifier'
import { TempoRaidUiAssetConsole } from '@/temporaid/ui/temporaid-ui-asset-console'
import { TempoRaidUiDisciplineSelect } from '@/temporaid/ui/temporaid-ui-discipline-select'
import { TempoRaidUiMintPanel } from '@/temporaid/ui/temporaid-ui-mint-panel'
import { TempoRaidUiSimulator } from '@/temporaid/ui/temporaid-ui-simulator'
import { TempoRaidUiTimelineBuilder } from '@/temporaid/ui/temporaid-ui-timeline-builder'
import { randomizeTimeline, simulateRotation, validateTimeline } from '@/temporaid/util/temporaid-engine'
import { DEFAULT_TIMELINE, type DisciplineId, type TimelineSlot } from '@/temporaid/util/temporaid-model'
import { createMetadata, createRotationQuery } from '@/temporaid/util/temporaid-render'

export function Component() {
  return <TempoRaidFeature />
}

function TempoRaidFeature() {
  const { account, connected } = useWalletUi()
  const client = useSolanaClient()
  const [discipline, setDiscipline] = useState<DisciplineId>('voidbreaker')
  const [timeline, setTimeline] = useState<TimelineSlot[]>(DEFAULT_TIMELINE)
  const [simulation, setSimulation] = useState(() => simulateRotation('voidbreaker', DEFAULT_TIMELINE))
  const [mintResult, setMintResult] = useState<TempoRaidMintResult>()
  const [verifierInput, setVerifierInput] = useState('')
  const [verifierOutput, setVerifierOutput] = useState<string>()
  const validation = useMemo(() => validateTimeline(timeline), [timeline])
  const query = useMemo(() => createRotationQuery(discipline, timeline), [discipline, timeline])
  const baseUrl = typeof window === 'undefined' ? 'http://localhost:3000' : window.location.origin
  const metadataUrl = `${baseUrl}/api/metadata/temporaid.json?${query}`
  const mediaUrl = `${baseUrl}/media/temporaid.svg?${query}`
  const metadata = useMemo(() => createMetadata(discipline, timeline, baseUrl), [baseUrl, discipline, timeline])
  const verifier = useTempoRaidVerifier({ client })

  function setSlotSkill(slotId: string, skillId: string) {
    setTimeline((current) => current.map((slot) => (slot.id === slotId ? { ...slot, skillId } : slot)))
  }

  function setSlotTime(slotId: string, time: number) {
    setTimeline((current) => current.map((slot) => (slot.id === slotId ? { ...slot, time } : slot)))
  }

  async function verifyAsset() {
    try {
      const verified = await verifier.verifyAsset(verifierInput.trim())
      setVerifierOutput(
        `Name: ${verified.name}\nOwner: ${verified.owner}\nUpdate authority: ${verified.updateAuthority}\nURI: ${verified.uri}`,
      )
    } catch (error) {
      setVerifierOutput(error instanceof Error ? error.message : String(error))
    }
  }

  return (
    <div className="min-h-full bg-[radial-gradient(circle_at_top_left,#164e63_0,#090d14_34rem,#03050a_100%)] px-4 py-5 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-5">
        <header className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-cyan-300 uppercase">Nightshift build 096</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-5xl">TempoRaid</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
              Dark-mode Solana combat-rotation builder for timed raid skills, deterministic boss simulation, first-party
              JSON/SVG metadata, and connected-wallet MPL Core devnet minting.
            </p>
          </div>
          {account ? (
            <TempoRaidMintFeature
              account={account}
              metadataName={metadata.name}
              metadataUrl={metadataUrl}
              mintResult={mintResult}
              setMintResult={(result) => {
                setMintResult(result)
                setVerifierInput(result.asset)
              }}
            />
          ) : (
            <TempoRaidUiMintPanel
              connected={connected}
              isMinting={false}
              mint={() => toast.error('Connect a wallet before minting.')}
            />
          )}
        </header>

        <TempoRaidUiDisciplineSelect disciplineId={discipline} setDiscipline={setDiscipline} />

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(24rem,0.75fr)]">
          <TempoRaidUiTimelineBuilder
            randomize={() => setTimeline(randomizeTimeline())}
            reset={() => setTimeline(DEFAULT_TIMELINE)}
            setSlotSkill={setSlotSkill}
            setSlotTime={setSlotTime}
            timeline={timeline}
            validation={validation}
          />
          <TempoRaidUiSimulator
            result={simulation}
            runSimulation={() => setSimulation(simulateRotation(discipline, timeline))}
          />
        </div>

        <TempoRaidUiAssetConsole
          assetAddress={mintResult?.asset}
          isChecking={verifier.isChecking}
          mediaUrl={mediaUrl}
          metadata={metadata}
          metadataUrl={metadataUrl}
          setVerifierInput={setVerifierInput}
          verifierInput={verifierInput}
          verifierOutput={verifierOutput}
          verifyAsset={verifyAsset}
        />
      </div>
    </div>
  )
}

function TempoRaidMintFeature({
  account,
  metadataName,
  metadataUrl,
  mintResult,
  setMintResult,
}: {
  account: UiWalletAccount
  metadataName: string
  metadataUrl: string
  mintResult?: TempoRaidMintResult
  setMintResult: (result: TempoRaidMintResult) => void
}) {
  const client = useSolanaClient()
  const mintHook = useTempoRaidMint({ account, client })

  async function mint() {
    try {
      const result = await mintHook.mintTempoRaid({ metadataUri: metadataUrl, name: metadataName })
      setMintResult(result)
      toast.success('TempoRaid rotation minted on devnet.')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : String(error))
    }
  }

  return (
    <TempoRaidUiMintPanel
      connected
      isMinting={mintHook.isMinting}
      mint={mint}
      owner={mintResult?.owner}
      signature={mintResult?.signature}
    />
  )
}
