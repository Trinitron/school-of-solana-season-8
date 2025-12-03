"use client"

import React, { ReactNode, useEffect, useMemo } from 'react'
import { createSolanaDevnet, createSolanaLocalnet, createWalletUiConfig, WalletUi } from '@wallet-ui/react'
import { WalletUiGillProvider } from '@wallet-ui/react-gill'
import { solanaMobileWalletAdapter } from './solana-mobile-wallet-adapter'

export function SolanaProvider({ children }: { children: ReactNode }) {
  // Create the wallet-ui config on the client only
  const config = useMemo(() => {
    return createWalletUiConfig({
      clusters: [createSolanaDevnet(), createSolanaLocalnet()],
    })
  }, [])

  // Initialize mobile wallet adapter once on mount (client-side)
  useEffect(() => {
    solanaMobileWalletAdapter({ clusters: config.clusters })
  }, [config])

  return (
    <WalletUi config={config}>
      <WalletUiGillProvider>{children}</WalletUiGillProvider>
    </WalletUi>
  )
}
