"use client";
import { usePrivy, useLogin, useLogout } from "@privy-io/react-auth";
import { useState, useEffect } from "react";
import {
  Wallet,
  MessageCircle,
  BarChart2,
  Clock,
  DollarSign,
  Zap,
  CreditCard,
  LogOut,
  User,
  TrendingUp,
  X,
  Plus,
  RefreshCw,
  Send,
  Loader2,
} from "lucide-react";
import { useSolanaWallets } from "@privy-io/react-auth/solana";
import { useSolanaAgent } from "@/lib/agent-embedded";
import { PublicKey } from "@solana/web3.js";

interface WalletData {
  solBalance: number;
  usdcBalance: number;
  transactionCount: number;
  recentTransactions: any[];
}

export default function NebulaHomePage() {
  const { ready, authenticated, user } = usePrivy();
  const { login } = useLogin();
  const { logout } = useLogout();
  const [activeSection, setActiveSection] = useState<
    "dashboard" | "chat" | "analytics"
  >("dashboard");

  if (!ready) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark-900 to-dark-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-red-400 mx-auto mb-4" />
          <p className="text-gray-100 text-lg font-medium">Loading Nebula...</p>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark-900 to-dark-800">
        <nav className="bg-dark-800 shadow-sm border-b border-red-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Wallet className="h-8 w-8 text-red-400" />
                <span className="text-2xl font-bold text-gray-100">Nebula</span>
              </div>
            </div>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white">
              Campus Payment <span className="text-red-400">Intelligence</span>
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
              Take control of your campus finances with real-time insights and
              smart analytics.
            </p>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: BarChart2,
                  title: "Smart Analytics",
                  description:
                    "Uncover deep insights into your spending patterns.",
                },
                {
                  icon: MessageCircle,
                  title: "AI Assistant",
                  description: "Chat naturally about your campus finances.",
                },
                {
                  icon: Clock,
                  title: "Real-Time Updates",
                  description:
                    "Stay informed with instant transaction updates.",
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="bg-dark-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-red-700"
                >
                  <feature.icon className="h-10 w-10 text-red-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-100">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-gray-300">{feature.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-12">
              <button
                onClick={login}
                className="inline-flex items-center px-6 py-3 bg-red-500 text-white text-lg font-semibold rounded-lg hover:bg-red-600 transition-colors duration-200 shadow-md hover:shadow-lg"
              >
                <User className="h-5 w-5 mr-2" />
                Connect with Google
              </button>
              <p className="mt-3 text-sm text-gray-500">
                Securely powered by Privy
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900 flex">
      <aside className="w-64 bg-dark-800 text-gray-100 hidden md:block border-r border-red-700">
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-8">
            <Wallet className="h-8 w-8 text-red-400" />
            <span className="text-xl font-bold">Nebula</span>
          </div>
          <nav className="space-y-2">
            {[
              { id: "dashboard", name: "Dashboard", icon: BarChart2 },
              { id: "chat", name: "AI Assistant", icon: MessageCircle },
              { id: "analytics", name: "Analytics", icon: TrendingUp },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id as any)}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                  activeSection === tab.id
                    ? "bg-red-500 text-white"
                    : "text-gray-300 hover:bg-red-700 hover:text-white"
                }`}
              >
                <tab.icon className="h-5 w-5 mr-3" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>
        <div className="p-6 border-t border-red-700">
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-sm text-gray-300 truncate">
              {user?.email?.address || "Connected User"}
            </span>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center px-4 py-3 text-sm font-medium text-gray-300 hover:bg-red-700 hover:text-white rounded-lg transition-colors duration-200"
          >
            <LogOut className="h-5 w-5 mr-3" />
            Logout
          </button>
        </div>
      </aside>

      <div className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="md:hidden bg-dark-800 shadow-sm p-4 mb-6 rounded-lg border border-red-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Wallet className="h-8 w-8 text-red-400" />
              <span className="text-xl font-bold text-gray-100">Nebula</span>
            </div>
            <button
              onClick={logout}
              className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors duration-200"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
        <div className="md:hidden border-b border-red-700 mb-6">
          <nav className="flex space-x-4 overflow-x-auto">
            {[
              { id: "dashboard", name: "Dashboard", icon: BarChart2 },
              { id: "chat", name: "AI Assistant", icon: MessageCircle },
              { id: "analytics", name: "Analytics", icon: TrendingUp },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id as any)}
                className={`flex items-center px-3 py-2 text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
                  activeSection === tab.id
                    ? "border-b-2 border-red-400 text-red-400"
                    : "text-gray-300 hover:text-white hover:border-red-600"
                }`}
              >
                <tab.icon className="h-5 w-5 mr-2" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="max-w-7xl mx-auto">
          {activeSection === "dashboard" && <DashboardSection />}
          {activeSection === "chat" && <ChatSection />}
          {activeSection === "analytics" && <AnalyticsSection />}
        </div>
      </div>
    </div>
  );
}

function WalletCreationModal({
  isOpen,
  onClose,
  onCreateWallet,
  isCreatingWallet,
}: {
  isOpen: boolean;
  onClose: () => void;
  onCreateWallet: () => void;
  isCreatingWallet: boolean;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-dark-800 rounded-xl shadow-xl max-w-md w-full border border-red-700">
        <div className="flex items-center justify-between p-6 border-b border-red-700">
          <h3 className="text-lg font-semibold text-white">
            Create Solana Wallet
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
            disabled={isCreatingWallet}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-red-500 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wallet className="h-8 w-8 text-red-400" />
            </div>
            <h4 className="text-xl font-semibold text-white mb-2">
              Setup Your Campus Wallet
            </h4>
            <p className="text-gray-300 text-sm">
              Create a secure Solana wallet to track your AirBills and PajCash
              transactions.
            </p>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={onClose}
              disabled={isCreatingWallet}
              className="flex-1 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50"
            >
              Later
            </button>
            <button
              onClick={onCreateWallet}
              disabled={isCreatingWallet}
              className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium disabled:opacity-50 flex items-center justify-center"
            >
              {isCreatingWallet ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Creating...
                </>
              ) : (
                "Create Wallet"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickActionsSection({
  walletAddress,
  onDataUpdate,
}: {
  walletAddress: string;
  onDataUpdate: (data: WalletData) => void;
}) {
  const [loading, setLoading] = useState(false);
  const [lastAction, setLastAction] = useState<string>("");

  const handleQuickAction = async (action: string) => {
    setLoading(true);
    setLastAction(action);

    try {
      let endpoint = "";
      let message = "";

      switch (action) {
        case "balance":
          message = "What's my balance?";
          break;
        case "transactions":
          message = "Show my recent transactions";
          break;
        case "campus_spending":
          message = "Analyze my campus spending";
          break;
        case "refresh":
          message = "Check my wallet balance";
          break;
        default:
          message = "What's my balance?";
      }

      // Use the chat API for all actions
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          walletAddress,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Quick action response:", data.response);

        // Parse the response to extract balance information if available
        const solMatch = data.response.match(/SOL:\s*([\d.]+)\s*SOL/);
        const usdcMatch = data.response.match(/USDC:\s*([\d.]+)\s*USDC/);

        if (solMatch || usdcMatch) {
          const walletData: WalletData = {
            solBalance: solMatch ? parseFloat(solMatch[1]) : 0,
            usdcBalance: usdcMatch ? parseFloat(usdcMatch[1]) : 0,
            transactionCount: 0,
            recentTransactions: [],
          };
          onDataUpdate(walletData);
        }
      }
    } catch (error) {
      console.error(`Error executing ${action}:`, error);
    } finally {
      setLoading(false);
      setLastAction("");
    }
  };

  const actions = [
    { id: "balance", label: "Check Balance", icon: DollarSign },
    { id: "transactions", label: "Recent Activity", icon: Clock },
    { id: "campus_spending", label: "Campus Analysis", icon: Zap },
    { id: "refresh", label: "Refresh Data", icon: RefreshCw },
  ];

  return (
    <div className="bg-dark-800 rounded-xl p-6 border border-red-700 mb-6">
      <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={() => handleQuickAction(action.id)}
            disabled={loading}
            className="flex items-center justify-center space-x-2 bg-red-500 bg-opacity-20 hover:bg-opacity-30 text-white px-4 py-3 rounded-lg transition-colors disabled:opacity-50 border border-red-600"
          >
            {loading && lastAction === action.id ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <action.icon className="h-4 w-4" />
            )}
            <span className="text-sm font-medium">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function DashboardSection() {
  const { user } = usePrivy();
  const { createWallet } = useSolanaWallets();
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [isCreatingWallet, setIsCreatingWallet] = useState(false);
  const [hasCheckedWallet, setHasCheckedWallet] = useState(false);
  const [walletData, setWalletData] = useState<WalletData | null>(null);
  const [loading, setLoading] = useState(false);

  const wallet = user?.wallet?.chainType === "solana" ? user.wallet : null;

  useEffect(() => {
    if (user && !hasCheckedWallet) {
      setHasCheckedWallet(true);
      if (!wallet) {
        setTimeout(() => setShowWalletModal(true), 500);
      }
    }
  }, [user, wallet, hasCheckedWallet]);

  useEffect(() => {
    if (wallet?.address) {
      fetchWalletData();
    }
  }, [wallet?.address]);

  const fetchWalletData = async () => {
    if (!wallet?.address) return;

    setLoading(true);
    try {
      const response = await fetch("/api/wallet/balance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ walletAddress: wallet.address }),
      });

      if (response.ok) {
        const data = await response.json();
        setWalletData(data);
      }
    } catch (error) {
      console.error("Error fetching wallet data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateWallet = async () => {
    try {
      setIsCreatingWallet(true);
      await createWallet();
      setShowWalletModal(false);
    } catch (error) {
      console.error("Error creating wallet:", error);
    } finally {
      setIsCreatingWallet(false);
    }
  };

  return (
    <>
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Dashboard</h2>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-300">
              Campus Financial Overview
            </span>
            {wallet && (
              <div className="flex items-center space-x-2 bg-dark-800 px-3 py-1 rounded-lg border border-red-700">
                <Wallet className="h-4 w-4 text-red-400" />
                <span className="text-xs text-gray-300">
                  {wallet.address.slice(0, 4)}...{wallet.address.slice(-4)}
                </span>
              </div>
            )}
          </div>
        </div>

        {!wallet && user && (
          <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Wallet className="h-5 w-5 text-red-400" />
                <span className="text-white text-sm font-medium">
                  No wallet connected
                </span>
              </div>
              <button
                onClick={() => setShowWalletModal(true)}
                className="flex items-center space-x-1 bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span>Create Wallet</span>
              </button>
            </div>
          </div>
        )}

        {wallet && (
          <QuickActionsSection
            walletAddress={wallet.address}
            onDataUpdate={setWalletData}
          />
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {[
            {
              icon: DollarSign,
              title: "SOL Balance",
              value: loading
                ? "Loading..."
                : walletData?.solBalance
                ? `${walletData.solBalance.toFixed(4)} SOL`
                : "--",
              color: "text-white",
            },
            {
              icon: DollarSign,
              title: "USDC Balance",
              value: loading
                ? "Loading..."
                : walletData?.usdcBalance
                ? `$${walletData.usdcBalance.toFixed(2)}`
                : "--",
              color: "text-green-400",
            },
            {
              icon: Clock,
              title: "Recent Transactions",
              value: loading
                ? "Loading..."
                : walletData?.transactionCount || "--",
              color: "text-red-400",
            },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-dark-800 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 border border-red-700"
            >
              <div className="flex items-center">
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
                <div className="ml-4">
                  <p className="text-sm text-gray-300">{stat.title}</p>
                  <p className="text-lg font-semibold text-white">
                    {stat.value}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-dark-800 rounded-xl shadow-sm p-6 border border-red-700">
          <h3 className="text-lg font-semibold text-white mb-4">
            Recent Activity
          </h3>
          {wallet ? (
            walletData?.recentTransactions?.length! > 0 ? (
              <div className="space-y-4">
                {walletData?.recentTransactions.slice(0, 5).map((tx, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-red-700 bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-colors duration-200 border border-red-600"
                  >
                    <div className="flex items-center">
                      <Zap className="h-6 w-6 text-red-400 mr-4" />
                      <div>
                        <p className="text-sm font-medium text-white">
                          {tx.type || "Transaction"}
                        </p>
                        <p className="text-sm text-gray-300">
                          {tx.signature?.slice(0, 8)}...
                          {tx.signature?.slice(-8)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-white">
                        {tx.amount ? `${tx.amount} SOL` : "N/A"}
                      </p>
                      <p className="text-sm text-gray-300">
                        {tx.blockTime
                          ? new Date(tx.blockTime * 1000).toLocaleDateString()
                          : "Recent"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Clock className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400">No recent transactions found</p>
              </div>
            )
          ) : (
            <div className="text-center py-8">
              <Wallet className="h-12 w-12 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-400">
                Create a wallet to view your transaction history
              </p>
            </div>
          )}
        </div>
      </div>

      <WalletCreationModal
        isOpen={showWalletModal}
        onClose={() => setShowWalletModal(false)}
        onCreateWallet={handleCreateWallet}
        isCreatingWallet={isCreatingWallet}
      />
    </>
  );
}

function ChatSection() {
  const { user } = usePrivy();
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! I'm Nebula, your campus payment assistant. I can help you check balances, analyze your spending on AirBills and PajCash, send tokens, and answer questions about your Solana wallet. What would you like to know?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [transferData, setTransferData] = useState<{
    recipient: string;
    amount: number;
    token?: string;
    purpose?: string;
  } | null>(null);

  const wallet = user?.wallet?.chainType === "solana" ? user.wallet : null;

  // Only get the agent if wallet exists
  const solanaAgent = wallet ? useSolanaAgent() : null;

  const sendMessage = async () => {
    if (!input.trim() || !wallet) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          walletAddress: wallet.address,
        }),
      });

      const data = await response.json();

      const suggestion = parseTransferSuggestion(data.response);
      if (suggestion) {
        setTransferData(suggestion);
        setShowTransferModal(true);
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.response ||
            "Sorry, I encountered an error processing your request.",
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Connection error. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const parseTransferSuggestion = (response: string) => {
    const transferKeywords = ["transfer", "send", "pay"];
    const hasTransferIntent = transferKeywords.some((keyword) =>
      response.toLowerCase().includes(keyword)
    );

    if (hasTransferIntent && response.includes("frontend")) {
      return {
        recipient: "",
        amount: 0,
        purpose: response.includes("airbills")
          ? "utilities"
          : response.includes("pajcash")
          ? "cashout"
          : "general",
      };
    }
    return null;
  };

  const executeTransfer = async () => {
    if (!solanaAgent || !transferData) return;

    try {
      setLoading(true);

      let recipient = transferData.recipient;
      if (transferData.purpose === "utilities") {
        recipient = process.env.NEXT_PUBLIC_AIRBILLS_ADDRESS!;
      } else if (transferData.purpose === "cashout") {
        recipient = process.env.NEXT_PUBLIC_PAJCASH_ADDRESS!;
      }

      let signature;
      let transferredToken;

      if (
        transferData.purpose === "utilities" ||
        transferData.purpose === "cashout"
      ) {
        signature = await solanaAgent.agent.methods.transfer(
          solanaAgent.agent,
          new PublicKey(recipient),
          transferData.amount,
          new PublicKey("EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v")
        );
        transferredToken = "USDC";
      } else {
        if (
          transferData.token === "USDC" ||
          transferData.token === "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"
        ) {
          signature = await solanaAgent.agent.methods.transfer(
            solanaAgent.agent,
            new PublicKey(recipient),
            transferData.amount,
            new PublicKey("EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v")
          );
          transferredToken = "USDC";
        } else {
          signature = await solanaAgent.agent.methods.transfer(
            solanaAgent.agent,
            new PublicKey(recipient),
            transferData.amount
          );
          transferredToken = "SOL";
        }
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Transfer completed successfully! 
        
Transaction: ${signature}
Amount: ${transferData.amount} ${transferredToken}
Purpose: ${transferData.purpose}

Your transaction has been processed on the Solana blockchain.`,
        },
      ]);

      setShowTransferModal(false);
      setTransferData(null);
    } catch (error: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Transfer failed: ${error.message}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickQuestions = [
    "What's my SOL balance?",
    "Check my USDC balance",
    "Show my campus spending",
    "How much did I spend on utilities?",
    "Analyze my PajCash usage",
    "Pay for electricity",
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">
        Campus AI Assistant
      </h2>

      <div
        className="bg-dark-800 shadow rounded-lg flex flex-col border border-red-700"
        style={{ height: "calc(100vh - 300px)" }}
      >
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.role === "user"
                    ? "bg-red-500 text-white"
                    : "bg-gray-700 text-gray-100"
                }`}
              >
                <div className="text-sm whitespace-pre-wrap">
                  {message.content}
                </div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-700 text-gray-100 px-4 py-2 rounded-lg">
                <Loader2 className="h-4 w-4 animate-spin" />
              </div>
            </div>
          )}
        </div>

        {!wallet && (
          <div className="p-4 border-t border-red-700">
            <p className="text-gray-400 text-sm text-center">
              Create a wallet to start chatting with your campus assistant
            </p>
          </div>
        )}

        {wallet && messages.length === 1 && (
          <div className="p-4 border-t border-red-700">
            <p className="text-gray-300 text-sm mb-2">Try asking:</p>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInput(question)}
                  className="text-xs bg-red-500 bg-opacity-20 text-red-300 px-2 py-1 rounded hover:bg-opacity-30 transition-colors"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {wallet && (
          <div className="border-t border-red-700 p-4">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Ask about balances, campus spending, or say 'pay for electricity'..."
                disabled={loading}
                className="flex-1 bg-dark-900 border border-red-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-red-500 focus:border-red-500"
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-500 hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {showTransferModal && transferData && (
        <TransferModal
          transferData={transferData}
          onConfirm={executeTransfer}
          onCancel={() => {
            setShowTransferModal(false);
            setTransferData(null);
          }}
          loading={loading}
        />
      )}
    </div>
  );
}

function TransferModal({
  transferData,
  onConfirm,
  onCancel,
  loading,
}: {
  transferData: any;
  onConfirm: () => void;
  onCancel: () => void;
  loading: boolean;
}) {
  const [amount, setAmount] = useState(transferData.amount || 0);
  const [recipient, setRecipient] = useState(transferData.recipient || "");
  const [tokenType, setTokenType] = useState("SOL");

  const updateTransferData = () => {
    transferData.amount = amount;
    transferData.recipient = recipient;
    transferData.token =
      tokenType === "USDC"
        ? "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"
        : undefined;
  };

  const handleConfirm = () => {
    updateTransferData();
    onConfirm();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-dark-800 rounded-xl shadow-xl max-w-md w-full border border-red-700">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Confirm Transfer
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Amount
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full bg-dark-900 border border-red-600 rounded-md px-3 py-2 text-white"
                placeholder="Enter amount"
                step="0.01"
                min="0"
              />
            </div>

            {transferData.purpose === "general" && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Recipient Address
                  </label>
                  <input
                    type="text"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="w-full bg-dark-900 border border-red-600 rounded-md px-3 py-2 text-white text-sm"
                    placeholder="Enter Solana address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Token Type
                  </label>
                  <select
                    value={tokenType}
                    onChange={(e) => setTokenType(e.target.value)}
                    className="w-full bg-dark-900 border border-red-600 rounded-md px-3 py-2 text-white"
                  >
                    <option value="SOL">SOL</option>
                    <option value="USDC">USDC</option>
                  </select>
                </div>
              </>
            )}

            <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded p-3">
              <p className="text-red-300 text-sm">
                Purpose:{" "}
                {transferData.purpose === "utilities"
                  ? "AirBills (Utilities) - USDC Only"
                  : transferData.purpose === "cashout"
                  ? "PajCash (Off-ramp) - USDC Only"
                  : `General Transfer - ${tokenType}`}
              </p>
              {transferData.purpose === "utilities" && (
                <p className="text-red-300 text-xs mt-1">
                  Recipient: AirBills Campus Service
                </p>
              )}
              {transferData.purpose === "cashout" && (
                <p className="text-red-300 text-xs mt-1">
                  Recipient: PajCash Off-ramp Service
                </p>
              )}
            </div>
          </div>

          <div className="flex space-x-3 mt-6">
            <button
              onClick={onCancel}
              disabled={loading}
              className="flex-1 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={
                loading ||
                amount <= 0 ||
                (transferData.purpose === "general" && !recipient.trim())
              }
              className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50 flex items-center justify-center"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Sending...
                </>
              ) : (
                "Confirm Transfer"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsSection() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Spending Analytics</h2>
      <div className="bg-dark-800 rounded-xl shadow-sm p-6 border border-red-700">
        <div className="text-center py-12">
          <TrendingUp className="h-12 w-12 text-gray-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">
            Campus Spending Insights
          </h3>
          <p className="text-gray-300 max-w-md mx-auto">
            Once you have transaction data, we'll show detailed analytics of
            your AirBills and PajCash spending patterns.
          </p>
        </div>
      </div>
    </div>
  );
}
