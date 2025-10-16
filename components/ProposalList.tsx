'use client';

import { ProposalCard } from './ProposalCard';

// Mock data - replace with actual blockchain data
const mockProposals = [
  {
    id: '1',
    title: 'Allocate 500 ABST for Marketing Campaign',
    description: 'This proposal aims to allocate 500 ABST tokens for a comprehensive marketing campaign to increase community engagement and attract new members to our DAO.',
    status: 'active' as const,
    votesFor: 1250,
    votesAgainst: 340,
    totalVotes: 1590,
    endTime: Date.now() + 86400000 * 3, // 3 days from now
    proposer: '0x1234...5678',
  },
  {
    id: '2',
    title: 'Implement New Governance Framework',
    description: 'Proposal to update our governance framework with improved voting mechanisms and proposal submission requirements.',
    status: 'active' as const,
    votesFor: 890,
    votesAgainst: 120,
    totalVotes: 1010,
    endTime: Date.now() + 86400000 * 5, // 5 days from now
    proposer: '0xabcd...efgh',
  },
  {
    id: '3',
    title: 'Treasury Diversification Strategy',
    description: 'This proposal outlines a strategy to diversify our DAO treasury across multiple assets to reduce risk and increase long-term sustainability.',
    status: 'active' as const,
    votesFor: 2100,
    votesAgainst: 890,
    totalVotes: 2990,
    endTime: Date.now() + 86400000 * 7, // 7 days from now
    proposer: '0x9876...4321',
  },
];

export function ProposalList() {
  return (
    <div className="space-y-6">
      {mockProposals.map((proposal) => (
        <ProposalCard key={proposal.id} proposal={proposal} />
      ))}
      
      {mockProposals.length === 0 && (
        <div className="text-center py-12 bg-gray-800 rounded-lg">
          <p className="text-gray-400">No active proposals at the moment</p>
          <p className="text-sm text-gray-500 mt-2">Be the first to create one!</p>
        </div>
      )}
    </div>
  );
}
