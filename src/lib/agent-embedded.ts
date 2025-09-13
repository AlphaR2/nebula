// could not use gill send ai does not support it
import {
  SolanaAgentKit,
  createOpenAITools,
} from "solana-agent-kit";
import TokenPlugin from "@solana-agent-kit/plugin-token";
import MiscPlugin from "@solana-agent-kit/plugin-misc";
import {
  useSolanaWallets,
  useSignTransaction,
  useSendTransaction,
  useSignMessage,
} from "@privy-io/react-auth/solana";
import {
  Connection,
  PublicKey,
  Transaction,
  VersionedTransaction,
} from "@solana/web3.js";

const rpcUrl =
  process.env.NEXT_PUBLIC_SOLANA_RPC_URL ||
  "https://api.mainnet-beta.solana.com";

if (!rpcUrl) {
  throw new Error(
    "NEXT_PUBLIC_SOLANA_RPC_URL environment variable is required"
  );
}

export function useSolanaAgent(
  rpcUrl: string = "https://api.devnet.solana.com"
) {
  const { wallets } = useSolanaWallets();
  const { signTransaction } = useSignTransaction();
  const { sendTransaction } = useSendTransaction();
  const { signMessage } = useSignMessage();

  const wallet = wallets[0];

  if (!wallet) {
    throw new Error("No Solana wallet connected through Privy");
  }

  const connection = new Connection(rpcUrl, "confirmed");

  // Create wallet adapter
  const walletAdapter = {
    publicKey: new PublicKey(wallet.address),

    signTransaction: async <T extends Transaction | VersionedTransaction>(
      transaction: T
    ): Promise<T> => {
      const signedTransaction = await signTransaction({
        transaction: transaction,
        connection: connection,
        address: wallet.address,
      });

      return signedTransaction as T;
    },

    signMessage: async (message: Uint8Array): Promise<Uint8Array> => {
      const signedMessage = await signMessage({
        message: message,
        options: {
          address: wallet.address,
          uiOptions: {
            title: "Sign this Message",
          },
        },
      });

      return signedMessage;
    },

    sendTransaction: async <T extends Transaction | VersionedTransaction>(
      transaction: T
    ): Promise<string> => {
      const receipt = await sendTransaction({
        transaction: transaction,
        connection: connection,
        address: wallet.address,
      });

      return receipt.signature;
    },

    signAllTransactions: async <T extends Transaction | VersionedTransaction>(
      transactions: T[]
    ): Promise<T[]> => {
      const signedTransactions: T[] = [];

      for (const tx of transactions) {
        const signedTx = await signTransaction({
          transaction: tx,
          connection: connection,
          address: wallet.address,
        });
        signedTransactions.push(signedTx as T);
      }

      return signedTransactions;
    },
    signAndSendTransaction: async <
      T extends Transaction | VersionedTransaction
    >(
      transaction: T
    ): Promise<{ signature: string }> => {
      const receipt = await sendTransaction({
        transaction: transaction,
        connection: connection,
        address: wallet.address,
      });

      return { signature: receipt.signature };
    },
  };

  const agent = new SolanaAgentKit(walletAdapter, rpcUrl, {})
    .use(TokenPlugin)
    .use(MiscPlugin);

  const tools = createOpenAITools(agent, agent.actions);

  return {
    agent,
    tools,
    wallet,
    connection,
  };
}

// old ones

// export function useSolanaAgent() {
//   // get wallets and signers from Privy
//   const { wallets } = useConnectedStandardWallets();
//   const { signTransaction } = useStandardSignTransaction();
//   const { signMessage } = useSignMessage();
//   const { signAndSendTransaction } = useStandardSignAndSendTransaction();
//   const wallet = wallets[0];

//   if (!wallet) {
//     throw new Error("No Solana wallet connected through Privy");
//   }

//   const connection = new Connection(rpcUrl, "confirmed");

//   //create standard wallet adapter
//   const walletAdapter = {

//     publicKey: new PublicKey(wallet.address),

//     signTransaction: async <T extends Transaction | VersionedTransaction>(transaction: T): Promise<T> => {
//       const serializedTx = transaction.serialize();
//       const signedTransaction = await signTransaction({
//         transaction: serializedTx,
//         wallet,
//       });
//       return signedTransaction;
//     },

//     signMessage: async (message: string) => {
//       const signedMessage = await signMessage({
//         message: new TextEncoder().encode(message),
//         options: {
//           address: wallet.address,
//           uiOptions: {
//             title: "Sign this Message",
//           },
//         },
//       });

//       return signedMessage;
//     },

//     sendTransaction: async (transaction: Uint8Array) => {
//       const signature = await signAndSendTransaction({
//         transaction,
//         wallet,
//       });

//       return signature.signature;
//     },

//     signAllTransactions: async (transactions: Uint8Array[]) => {
//       const signedTransactions = [];
//       for (const tx of transactions) {
//         const signedTx = await signTransaction({
//           transaction: tx,
//           wallet,
//         });

//         signedTransactions.push(signedTx);
//       }

//       return signedTransactions;
//     },

//     signAndSendTransaction: async (transaction: Uint8Array) => {
//       const result = await signAndSendTransaction({
//         transaction,
//         wallet,
//       });

//       return { signature: result.signature };
//     },
//   };

//   const agent = new SolanaAgentKit(walletAdapter, rpcUrl, {})
//     .use(TokenPlugin)
//     .use(DefiPlugin)
//     .use(MiscPlugin);

//   const tools = createLangchainTools(agent, agent.actions);

//   return {
//     agent,
//     tools,
//     wallet,
//     rpc,
//     rpcSubscriptions,
//   };
// }

// const { user } = usePrivy();
// const { signTransaction } = useSignTransaction();

// const transaction = new Transaction();

// const wallet = user?.wallet;

// const agent = new SolanaAgentKit(
//   {
//     publicKey: getPublicKeyFromAddress(wallet?.address),

//     signTransaction: async (tx) => {
//       const signed = await useSignTransaction({
//         tr,
//       });
//       return signed;
//     },
//     signMessage: async (msg: any) => {
//       const signed = await useSignMessage(msg);
//       return signed;
//     },
//     sendTransaction: async (tx) => {
//       const connection = new Connection("YOUR_RPC_URL", "confirmed");
//       return await wallet.sendTransaction(tx, connection);
//     },
//     signAllTransactions: async (txs) => {
//       const signed = await wallet.signAllTransactions(txs);
//       return signed;
//     },
//     signAndSendTransaction: async (tx) => {
//       const signed = await wallet.signTransaction(tx);
//       const connection = new Connection("YOUR_RPC_URL", "confirmed");
//       const sig = await wallet.sendTransaction(signed, connection);
//       return { signature: sig };
//     },
//   },
//   "YOUR_RPC_URL",
//   {}
// )
//   .use(TokenPlugin)
//   .use(DefiPlugin)
//   .use(MiscPlugin);

// // Create tools for your AI model
// const tools = createVercelAITools(agent, agent.actions);
