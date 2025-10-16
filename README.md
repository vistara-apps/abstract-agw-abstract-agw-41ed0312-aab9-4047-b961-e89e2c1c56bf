# DAO Forge - AI-Powered Governance for Micro-DAOs

A production-ready decentralized application built on Abstract L2 with Abstract Global Wallet (AGW) integration.

## Features

- **AI-Assisted Proposal Generation**: Generate comprehensive DAO proposals with AI assistance
- **Simplified Proposal Management**: Intuitive dashboard to create, track, and manage proposals
- **Tokenized Voting**: Secure, on-chain, token-weighted voting on Abstract Testnet
- **Engagement & Incentives**: Reward active participation in governance
- **Abstract Global Wallet**: Seamless onboarding with email, social login, or passkeys

## Tech Stack

- **Frontend**: Next.js 15 (App Router) + React 19
- **Blockchain**: Abstract Testnet (Chain ID: 11124)
- **Wallet**: Abstract Global Wallet (AGW)
- **Smart Contracts**: Wagmi v2 + Viem v2
- **Styling**: Tailwind CSS (standard classes only)
- **State Management**: React Query + AbstractWalletProvider

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Abstract Testnet wallet (created via AGW)

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Abstract Global Wallet Integration

This dApp uses Abstract Global Wallet for seamless user onboarding:

1. **No Seed Phrases**: Users sign up with email, social accounts, or passkeys
2. **Cross-Application**: Wallet works across all Abstract applications
3. **Gasless Transactions**: Native account abstraction handles gas fees
4. **Scalable**: Designed for 100M+ users

## Smart Contract Integration

The app integrates with governance smart contracts on Abstract Testnet:

- **Proposal Creation**: Users create proposals via `createProposal` function
- **Voting**: Token-weighted voting via `castVote` function
- **Proposal Tracking**: Real-time proposal status and vote counts

## Development

### Project Structure

```
dao-forge/
├── app/                    # Next.js app directory
│   ├── create/            # Create proposal page
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   └── providers.tsx      # AGW and React Query providers
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Hero.tsx           # Landing hero section
│   ├── ProposalCard.tsx   # Individual proposal card
│   └── ProposalList.tsx   # List of proposals
├── lib/                   # Utilities and contracts
│   ├── contracts.ts       # Contract addresses and ABIs
│   └── utils.ts           # Helper functions
└── public/                # Static assets
```

### Key Technologies

- **AbstractWalletProvider**: Global wallet state management
- **Wagmi Hooks**: `useAccount`, `useConnect`, `useDisconnect`, `useWriteContract`
- **Viem**: Low-level blockchain interactions
- **React Query**: Efficient data fetching and caching

## Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Variables

No environment variables required for basic functionality. For AI features, add:

```env
OPENAI_API_KEY=your_api_key_here
```

## Abstract Testnet Details

- **Chain ID**: 11124
- **RPC**: https://api.testnet.abs.xyz
- **Explorer**: https://explorer.testnet.abs.xyz
- **Native Token**: ABST (for gas and governance)

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Use only standard Tailwind CSS classes
2. Follow TypeScript best practices
3. Test on Abstract Testnet before submitting
4. Ensure proper error handling

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- Abstract Docs: https://docs.abs.xyz
- AGW Docs: https://docs.abs.xyz/abstract-global-wallet
- GitHub Issues: [Create an issue](https://github.com/yourusername/dao-forge/issues)

## Roadmap

- [ ] Deploy governance smart contracts to Abstract Testnet
- [ ] Integrate actual AI proposal generation API
- [ ] Add proposal execution functionality
- [ ] Implement reputation system and badges
- [ ] Add proposal templates
- [ ] Multi-DAO support
- [ ] Mobile app (React Native)

---

Built with ❤️ on Abstract L2
