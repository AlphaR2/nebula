import { NextRequest, NextResponse } from "next/server";
import { Connection, PublicKey } from "@solana/web3.js";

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
    const { action, walletAddress } = await req.json();

    if (!walletAddress) {
      return NextResponse.json(
        { error: "Wallet address required" },
        { status: 400 }
      );
    }

    const connection = new Connection(rpcUrl, "confirmed");

    const publicKey = new PublicKey(walletAddress);

    switch (action) {
      case "balance":
        return await handleBalanceCheck(connection, publicKey, walletAddress);

      case "transactions":
        return await handleTransactionHistory(
          connection,
          publicKey,
          walletAddress
        );

      case "campus_spending":
        return await handleCampusAnalysis(connection, publicKey, walletAddress);

      case "refresh":
        return await handleRefreshData(connection, publicKey, walletAddress);

      default:
        return NextResponse.json({ error: "Unknown action" }, { status: 400 });
    }
  } catch (error: any) {
    console.error("Error executing wallet action:", error);
    return NextResponse.json(
      { error: "Failed to execute action", details: error.message },
      { status: 500 }
    );
  }
}

async function handleBalanceCheck(
  connection: Connection,
  publicKey: PublicKey,
  walletAddress: string
) {
  const solBalance = await connection.getBalance(publicKey);
  const solBalanceInSol = solBalance / 1e9;

  // Get USDC balance
  let usdcBalance = 0;
  try {
    const USDC_MINT = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";
    const tokenAccounts = await connection.getParsedTokenAccountsByOwner(
      publicKey,
      {
        mint: new PublicKey(USDC_MINT),
      }
    );

    if (tokenAccounts.value.length > 0) {
      usdcBalance =
        tokenAccounts.value[0].account.data.parsed.info.tokenAmount.uiAmount ||
        0;
    }
  } catch (error) {
    console.log("No USDC account found");
  }

  return NextResponse.json({
    solBalance: solBalanceInSol,
    usdcBalance: usdcBalance,
    transactionCount: 0,
    recentTransactions: [],
    message: `Balance updated: ${solBalanceInSol.toFixed(
      4
    )} SOL, $${usdcBalance.toFixed(2)} USDC`,
  });
}

async function handleTransactionHistory(
  connection: Connection,
  publicKey: PublicKey,
  walletAddress: string
) {
  const signatures = await connection.getSignaturesForAddress(publicKey, {
    limit: 20,
  });

  const detailedTransactions = await Promise.all(
    signatures.slice(0, 10).map(async (sig) => {
      try {
        const tx = await connection.getTransaction(sig.signature, {
          maxSupportedTransactionVersion: 0,
        });

        return {
          signature: sig.signature,
          blockTime: sig.blockTime,
          slot: sig.slot,
          fee: tx?.meta?.fee || 0,
          success: tx?.meta?.err === null,
        };
      } catch (error) {
        return {
          signature: sig.signature,
          blockTime: sig.blockTime,
          slot: sig.slot,
          fee: 0,
          success: false,
        };
      }
    })
  );

  return NextResponse.json({
    solBalance: 0,
    usdcBalance: 0,
    transactionCount: signatures.length,
    recentTransactions: detailedTransactions,
    message: `Found ${signatures.length} recent transactions`,
  });
}

//proper spending analysis
async function handleCampusAnalysis(
  connection: Connection,
  publicKey: PublicKey,
  walletAddress: string
) {
  // This is where you'd implement campus-specific spending analysis
  // For now, we'll return sample analysis

  const signatures = await connection.getSignaturesForAddress(publicKey, {
    limit: 50,
  });

  // Mock campus spending categorization
  const campusAnalysis = {
    airbills: {
      total: 45.3,
      transactions: Math.floor(signatures.length * 0.3),
      categories: {
        electricity: 25.5,
        airtime: 15.8,
        water: 4.0,
      },
    },
    pajcash: {
      total: 120.75,
      transactions: Math.floor(signatures.length * 0.2),
      recent_cashouts: [50.0, 35.75, 35.0],
    },
  };

  return NextResponse.json({
    solBalance: 0,
    usdcBalance: 0,
    transactionCount: signatures.length,
    recentTransactions: [],
    campusAnalysis,
    message: `Campus Analysis: $${campusAnalysis.airbills.total} AirBills, $${campusAnalysis.pajcash.total} PajCash`,
  });
}

async function handleRefreshData(
  connection: Connection,
  publicKey: PublicKey,
  walletAddress: string
) {
  // Comprehensive data refresh
  const [solBalance, signatures] = await Promise.all([
    connection.getBalance(publicKey),
    connection.getSignaturesForAddress(publicKey, { limit: 10 }),
  ]);

  const solBalanceInSol = solBalance / 1e9;

  return NextResponse.json({
    solBalance: solBalanceInSol,
    usdcBalance: 0,
    transactionCount: signatures.length,
    recentTransactions: signatures.map((sig) => ({
      signature: sig.signature,
      blockTime: sig.blockTime,
      slot: sig.slot,
    })),
    message: "Data refreshed successfully",
  });
}
