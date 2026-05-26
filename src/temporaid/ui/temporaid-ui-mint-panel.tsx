import { Coins, Wallet } from 'lucide-react'

import { Badge } from '@/core/ui/badge'
import { Button } from '@/core/ui/button'
import { SolanaUiWalletDialog } from '@/solana/ui/solana-ui-wallet-dialog'

export function TempoRaidUiMintPanel({
  connected,
  isMinting,
  mint,
  owner,
  signature,
}: {
  connected: boolean
  isMinting: boolean
  mint: () => void
  owner?: string
  signature?: string
}) {
  return (
    <section className="rounded-lg border border-cyan-300/30 bg-cyan-950/20 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-50">Wallet-Signed Mint</h2>
          <p className="text-xs text-slate-300">
            Connected wallet is fee payer, owner, and update authority. No pasted destination wallet. No server mint.
          </p>
        </div>
        <SolanaUiWalletDialog />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button disabled={!connected || isMinting} onClick={mint}>
          {connected ? <Coins /> : <Wallet />}
          {isMinting ? 'Minting...' : 'Mint rotation'}
        </Button>
        <Badge variant={connected ? 'secondary' : 'outline'}>
          {connected ? 'Wallet connected' : 'Wallet required'}
        </Badge>
      </div>
      <div className="mt-4 grid gap-2 text-xs text-slate-300">
        {owner ? <div className="break-all">Owner/update authority: {owner}</div> : null}
        {signature ? <div className="break-all">Transaction: {signature}</div> : null}
      </div>
    </section>
  )
}
