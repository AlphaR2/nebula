import { NextRequest, NextResponse } from "next/server";
import { ChatOpenAI } from "@langchain/openai";
import { SolanaAgentKit } from "solana-agent-kit";
import TokenPlugin from "@solana-agent-kit/plugin-token";
import MiscPlugin from "@solana-agent-kit/plugin-misc";
import { Connection, PublicKey } from "@solana/web3.js";

export async function POST(req: NextRequest) {

  try {
    const { message, walletAddress } = await req.json();

    // Basic validation
    if (!walletAddress) {
      return NextResponse.json(
        { error: "Wallet address required" },
        { status: 400 }
      );
    }
    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Valid message required" },
        { status: 400 }
      );
    }
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    // Validate wallet address format
    let publicKey: PublicKey;
    try {
      publicKey = new PublicKey(walletAddress);
    } catch (error) {
      return NextResponse.json(
        { error: "Invalid wallet address format" },
        { status: 400 }
      );
    }

    // Create connection
    const connection = new Connection(
      process.env.NEXT_PUBLIC_SOLANA_RPC_URL ||
        "https://api.mainnet-beta.solana.com",
      { commitment: "confirmed" }
    );

    // Create read-only wallet adapter
    const readOnlyWalletAdapter = {
      publicKey,
      signTransaction: async () => {
        throw new Error("Read-only wallet");
      },
      signMessage: async () => {
        throw new Error("Read-only wallet");
      },
      sendTransaction: async () => {
        throw new Error("Read-only wallet");
      },
      signAllTransactions: async () => {
        throw new Error("Read-only wallet");
      },
      signAndSendTransaction: async () => {
        throw new Error("Read-only wallet");
      },
    };

    // Initialize SolanaAgentKit
    console.log("Initializing SolanaAgentKit for wallet:", walletAddress);
    const agent = new SolanaAgentKit(
      readOnlyWalletAdapter,
      process.env.NEXT_PUBLIC_SOLANA_RPC_URL ||
        "https://api.mainnet-beta.solana.com",
      {
        OPENAI_API_KEY: process.env.OPENAI_API_KEY,
        HELIUS_API_KEY: process.env.HELIUS_API_KEY,
      }
    )
      .use(TokenPlugin)
      .use(MiscPlugin);

    // Test connection
    const slot = await connection.getSlot();
    console.log("Current slot:", slot);

    // Define tool functions
    const checkBalance = async () => {
      console.log("Executing balance check...");
      try {
        const solBalance = await agent.methods.get_balance(agent);
        console.log("SOL balance:", solBalance);

        let response = `Your current balances:\nSOL: ${solBalance.toFixed(
          4
        )} SOL`;

        try {
          const usdcMint = new PublicKey(
            "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"
          );
          const usdcBalance = await agent.methods.get_balance(agent, usdcMint);
          console.log("USDC balance:", usdcBalance);
          response += `\nUSDC: ${usdcBalance.toFixed(2)} USDC`;
        } catch (tokenError: any) {
          console.warn("USDC balance error:", tokenError.message);
          response += "\nUSDC: 0.00 USDC (no token account)";
        }

        return response;
      } catch (error: any) {
        console.error("Balance check error:", error);
        return `Error checking balance: ${error.message}`;
      }
    };

    const getTransactionHistory = async () => {
      console.log("Executing transaction history check...");
      try {
        const signatures = await connection.getSignaturesForAddress(publicKey, {
          limit: 5,
        });

        if (signatures.length === 0) {
          return "No recent transactions found for this wallet.";
        }

        let response = `Recent transactions (${signatures.length} found):\n`;
        for (let i = 0; i < signatures.length; i++) {
          const sig = signatures[i];
          response += `${i + 1}. ${sig.signature.slice(
            0,
            8
          )}...${sig.signature.slice(-8)}`;
          if (sig.blockTime) {
            response += ` (${new Date(
              sig.blockTime * 1000
            ).toLocaleDateString()})`;
          }
          response += "\n";
        }

        return response;
      } catch (error: any) {
        console.error("Transaction history error:", error);
        return `Error getting transaction history: ${error.message}`;
      }
    };

    // Determine intent and execute appropriate function
    const lowerMessage = message.toLowerCase();
    let toolResult = "";
    let needsLLM = true;

    if (
      lowerMessage.includes("balance") ||
      lowerMessage.includes("sol") ||
      lowerMessage.includes("usdc") ||
      lowerMessage.includes("money") ||
      lowerMessage.includes("funds")
    ) {
      console.log("Detected balance query, executing balance check...");
      toolResult = await checkBalance();
      needsLLM = false; // Direct response
    } else if (
      lowerMessage.includes("transaction") ||
      lowerMessage.includes("history") ||
      lowerMessage.includes("activity") ||
      lowerMessage.includes("recent")
    ) {
      console.log(
        "Detected transaction query, executing transaction history..."
      );
      toolResult = await getTransactionHistory();
      needsLLM = false; // Direct response
    }

    let finalResponse = "";

    if (!needsLLM && toolResult) {
      // Direct response from tool
      finalResponse = toolResult;
    } else {
      // Use LLM for complex queries or when tools aren't sufficient
      console.log("Using LLM for complex query...");

      const llm = new ChatOpenAI({
        temperature: 0.2,
        openAIApiKey: process.env.OPENAI_API_KEY,
        modelName: "gpt-4o-mini",
      });

      // If we have tool results, include them in the context
      let contextMessage = `You are Nebula, a campus payment assistant for Solana wallet ${walletAddress}.`;

      if (toolResult) {
        contextMessage += `\n\nHere's the current data:\n${toolResult}`;
      }

      contextMessage += `\n\nUser question: ${message}`;

      const response: any = await llm.invoke([
        { role: "system", content: contextMessage },
        { role: "user", content: message },
      ]);

      finalResponse =
        response.content || "I apologize, but I couldn't process your request.";
    }

    console.log("Final response:", finalResponse);

    return NextResponse.json({
      response: finalResponse,
      walletAddress,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("API error:", error.message, error.stack);
    return NextResponse.json(
      {
        error: "Failed to process request",
        details:
          process.env.NODE_ENV === "development" ? error.message : undefined,
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
