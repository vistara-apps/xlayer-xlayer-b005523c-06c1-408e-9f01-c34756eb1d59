# MultiChain Maestro - X Layer & Solana Bridge

A production-ready Next.js dApp for seamlessly managing, bridging, and swapping assets across Solana and X Layer with minimal fees.

## Features

- **Multi-Chain Portfolio View**: Track all assets across Solana and X Layer in one dashboard
- **Cross-Chain Bridge**: Low-cost bridging between Solana and X Layer
- **X Layer Swaps**: Gas-efficient token swaps on X Layer
- **Batch Transactions**: Bundle multiple transactions to save on gas
- **DeFi Integration**: Access lending and farming protocols on X Layer
- **Ultra-Low Fees**: Leverage X Layer's negligible gas costs (~$0.001 per transaction)

## Tech Stack

- **Next.js 15** with App Router
- **React 19**
- **Wagmi v2** for X Layer wallet connection
- **Viem** for blockchain interactions
- **Solana Web3.js** for Solana integration
- **Tailwind CSS** for styling
- **TypeScript** for type safety

## X Layer Network Details

- **Chain ID**: 196
- **RPC Endpoint**: https://rpc.xlayer.tech
- **Native Token**: OKB (18 decimals)
- **Block Explorer**: https://www.okx.com/explorer/xlayer
- **TPS**: 5,000+
- **Gas Costs**: Negligible compared to Ethereum

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.local.example .env.local
   ```
   Add your WalletConnect Project ID from https://cloud.walletconnect.com

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open browser**:
   Navigate to http://localhost:3000

## Wallet Connection

### X Layer (EVM)
- OKX Wallet (recommended)
- MetaMask
- WalletConnect

### Solana
- Phantom Wallet
- Solflare
- Other Solana wallets

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Main dashboard
│   ├── providers.tsx       # Wagmi & Solana providers
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Navigation & wallet connection
│   ├── AssetCard.tsx       # Asset display component
│   ├── BridgeForm.tsx      # Cross-chain bridge interface
│   ├── SwapForm.tsx        # Token swap interface
│   ├── BatchTransactionBuilder.tsx  # Batch transaction UI
│   ├── TransactionHistory.tsx       # Transaction list
│   ├── DeFiProtocolCard.tsx        # DeFi protocol cards
│   └── SolanaWalletProvider.tsx    # Solana wallet setup
└── lib/
    └── wagmi.ts            # X Layer chain configuration
```

## Key Features Implementation

### Bridge Assets
- Select source chain (Solana or X Layer)
- Choose token and amount
- Automatic fee calculation
- Fast finality confirmation

### Swap Tokens
- X Layer native swaps
- Real-time price quotes
- Minimal slippage
- Ultra-low gas fees

### Batch Transactions
- Add multiple actions (approve, swap, stake)
- Single transaction execution
- Atomic operations
- Gas optimization

### DeFi Access
- Lending protocols
- Yield farming
- Liquidity pools
- Low-cost participation

## Gas Optimization

All X Layer transactions are optimized for minimal gas usage:
- Efficient smart contract calls
- Batched operations
- Optimized data structures
- Calldata optimization

## Security

- Client-side wallet integration
- No private key storage
- Secure RPC connections
- Transaction simulation before execution

## Deployment

Build for production:
```bash
npm run build
npm start
```

Deploy to Vercel, Netlify, or any Next.js hosting platform.

## License

MIT

## Support

For issues or questions:
- X Layer Docs: https://docs.xlayer.tech
- OKX Wallet: https://docs.okx.com/wallet/
- Solana Docs: https://docs.solana.com
