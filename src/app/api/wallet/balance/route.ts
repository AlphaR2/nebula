import { NextRequest, NextResponse } from "next/server";
import { Connection, PublicKey } from "@solana/web3.js";
import { TOKEN_PROGRAM_ID } from "@solana/spl-token";

const USDC_MINT = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";
const rpcUrl =
  process.env.NEXT_PUBLIC_SOLANA_RPC_URL ||
  "https://api.mainnet-beta.solana.com";

if (!rpcUrl) {
  throw new Error(
    "NEXT_PUBLIC_SOLANA_RPC_URL environment variable is required"
  );
}

export async function POST(req: NextRequest) {
  try {
    const { walletAddress } = await req.json();

    if (!walletAddress) {
      return NextResponse.json(
        { error: "Wallet address required" },
        { status: 400 }
      );
    }

    const connection = new Connection(rpcUrl, "confirmed");

    const publicKey = new PublicKey(walletAddress);

    // Get SOL balance
    const solBalance = await connection.getBalance(publicKey);
    const solBalanceInSol = solBalance / 1e9; // Convert lamports to SOL

    // Get USDC balance
    let usdcBalance = 0;
    try {
      const tokenAccounts = await connection.getParsedTokenAccountsByOwner(
        publicKey,
        {
          mint: new PublicKey(USDC_MINT),
        }
      );

      if (tokenAccounts.value.length > 0) {
        const usdcAccount = tokenAccounts.value[0];
        usdcBalance =
          usdcAccount.account.data.parsed.info.tokenAmount.uiAmount || 0;
      }
    } catch (error) {
      console.log("No USDC token account found");
    }

    // Get recent transactions
    const signatures = await connection.getSignaturesForAddress(publicKey, {
      limit: 10,
    });
    const recentTransactions = signatures.map((sig) => ({
      signature: sig.signature,
      blockTime: sig.blockTime,
      slot: sig.slot,
    }));

    return NextResponse.json({
      solBalance: solBalanceInSol,
      usdcBalance: usdcBalance,
      transactionCount: signatures.length,
      recentTransactions: recentTransactions,
      walletAddress: walletAddress,
    });
  } catch (error: any) {
    console.error("Error fetching wallet balance:", error);
    return NextResponse.json(
      { error: "Failed to fetch wallet data", details: error.message },
      { status: 500 }
    );
  }
}
