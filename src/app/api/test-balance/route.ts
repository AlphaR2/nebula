import { NextRequest, NextResponse } from "next/server";
import { SolanaAgentKit } from "solana-agent-kit";
import TokenPlugin from "@solana-agent-kit/plugin-token";
import MiscPlugin from "@solana-agent-kit/plugin-misc";
import { Connection, PublicKey } from "@solana/web3.js";

export async function GET(req: NextRequest) {
  try {
    console.log("Testing /api/test-balance endpoint...");
    const connection = new Connection(
      process.env.NEXT_PUBLIC_SOLANA_RPC_URL || "https://api.mainnet-beta.solana.com",
      { commitment: "confirmed", confirmTransactionInitialTimeout: 60000 }
    );

    const walletAddress = "add here";
    console.log("Validating wallet address:", walletAddress);
    const wallet = new PublicKey(walletAddress);

    const readOnlyWalletAdapter = {
      publicKey: wallet,
      signTransaction: async () => { throw new Error("Not implemented"); },
      signMessage: async () => { throw new Error("Not implemented"); },
      sendTransaction: async () => { throw new Error("Not implemented"); },
      signAllTransactions: async () => { throw new Error("Not implemented"); },
      signAndSendTransaction: async () => { throw new Error("Not implemented"); },
    };

    console.log("Initializing SolanaAgentKit...");
    const agent = new SolanaAgentKit(
      readOnlyWalletAdapter,
      process.env.NEXT_PUBLIC_SOLANA_RPC_URL || "https://api.mainnet-beta.solana.com",
      { OPENAI_API_KEY: process.env.OPENAI_API_KEY, HELIUS_API_KEY: process.env.HELIUS_API_KEY }
    ).use(TokenPlugin).use(MiscPlugin);

    console.log("Testing RPC connection...");
    const slot = await connection.getSlot();
    console.log("Current slot:", slot);

    console.log("Testing SOL balance...");
    const solBalance = await agent.methods.get_balance(agent);
    console.log("SOL balance result:", solBalance);

    console.log("Testing USDC balance...");
    const usdcMint = new PublicKey("Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB");
    const usdcBalance = await agent.methods.get_balance(agent, usdcMint);
    console.log("USDC balance result:", usdcBalance);

    return NextResponse.json({ solBalance, usdcBalance });
  } catch (error: any) {
    console.error("getBalance test error:", error.message, error.stack);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}