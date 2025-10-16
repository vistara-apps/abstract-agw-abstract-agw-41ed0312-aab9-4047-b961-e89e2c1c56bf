'use client';

import { useAccount } from 'wagmi';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ProposalList } from '@/components/ProposalList';
import { CreateProposalButton } from '@/components/CreateProposalButton';

export default function HomePage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {!isConnected ? (
          <Hero />
        ) : (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">Active Proposals</h1>
                <p className="text-gray-400 mt-2">Vote on proposals or create your own with AI assistance</p>
              </div>
              <CreateProposalButton />
            </div>
            
            <ProposalList />
          </div>
        )}
      </main>
    </div>
  );
}
