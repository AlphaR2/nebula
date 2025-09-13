# Nebula

Nebula is a Next.js application providing campus payment intelligence and an AI-powered assistant for Solana wallets. It enables users to connect their Solana wallet, check balances, analyze spending, view recent transactions, and interact with an AI assistant for payment-related queries.

## Features

- **Solana Wallet Integration**: Secure login and wallet management via Privy and Solana.
- **Dashboard**: View balances, recent transactions, and campus spending analytics.
- **AI Assistant**: Chat with an AI to check balances, analyze spending, and perform token transfers.
- **Quick Actions**: Instantly check balances, view recent activity, and refresh wallet data.
- **Spending Analytics**: Visualize and analyze spending patterns for AirBills and PajCash.
- **Responsive UI**: Modern, dark-themed interface with Tailwind CSS.

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- pnpm, npm, yarn, or bun

### Installation

1. **Clone the repository:**
   ```sh
   git clone <your-repo-url>
   cd nebula
   ```

2. **Install dependencies:**
   ```sh
   pnpm install
   # or
   npm install
   # or
   yarn install
   # or
   bun install
   ```

3. **Configure environment variables:**

   Copy `env-example.ts` to `.env.local` and fill in the required values:
   ```sh
   cp env-example.ts .env.local
   ```

   Required variables:
   - `OPENAI_API_KEY`
   - `NEXT_PUBLIC_SOLANA_RPC_URL`
   - `NEXT_PUBLIC_SOLANA_NETWORK`
   - `HELIUS_API_KEY`
   - `NEXT_PUBLIC_PRIVY_APP_ID`
   - `AIRBILLS_ADDRESS`
   - `PAJCASH_ADDRESS`

## Running the App

Start the development server:

```sh
pnpm dev
# or
npm run dev
# or
yarn dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- [`src/app/page.tsx`](src/app/page.tsx): Main application page, dashboard, chat, and analytics sections.
- [`src/components/providers/PrivyProvider.tsx`](src/components/providers/PrivyProvider.tsx): Privy and Solana provider setup.
- [`src/app/api/chat/route.ts`](src/app/api/chat/route.ts): API route for AI assistant chat, integrates with SolanaAgentKit and OpenAI.
- [`src/app/api/test-balance/route.ts`](src/app/api/test-balance/route.ts): API route for testing wallet balance retrieval.
- [`src/app/globals.css`](src/app/globals.css): Global styles and Tailwind CSS theme.

## Technologies Used

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Solana Web3.js](https://solana-labs.github.io/solana-web3.js/)
- [Privy](https://privy.io/) for authentication
- [Solana Agent Kit](https://github.com/solana-agent/solana-agent-kit)
- [OpenAI](https://platform.openai.com/) for AI assistant

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## License