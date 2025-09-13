"use client";

import { PrivyProvider } from "@privy-io/react-auth";
import { SolanaProviderClient } from "./SolanaProvider";
import { toSolanaWalletConnectors } from "@privy-io/react-auth/solana";

const privyAppId = process.env.NEXT_PUBLIC_PRIVY_APP_ID || "";

const rpcUrl =
  process.env.NEXT_PUBLIC_SOLANA_RPC_URL ||
  "https://api.mainnet-beta.solana.com";

if (!privyAppId) {
  throw new Error("NEXT_PUBLIC_PRIVY_ID environment variable is required");
}

if (!rpcUrl) {
  throw new Error(
    "NEXT_PUBLIC_SOLANA_RPC_URL environment variable is required"
  );
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SolanaProviderClient>
      <PrivyProvider
        appId={privyAppId}
        config={{
          externalWallets: {
            solana: { connectors: toSolanaWalletConnectors() },
          },
          embeddedWallets: {
            solana: {
              createOnLogin: "off",
            },
          },
          appearance: {
            theme: "#1a1a1a",
            walletChainType: "solana-only",
          },
          solanaClusters: [
            {
              name: "mainnet-beta",
              rpcUrl: "https://api.mainnet-beta.solana.com",
            },
          ],
        }}
      >
        {children}
      </PrivyProvider>
    </SolanaProviderClient>
  );
}
