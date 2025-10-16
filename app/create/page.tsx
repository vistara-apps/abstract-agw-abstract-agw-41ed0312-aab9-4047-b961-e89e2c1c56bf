'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAccount } from 'wagmi';
import { Header } from '@/components/Header';
import { ArrowLeftIcon, SparklesIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function CreateProposalPage() {
  const router = useRouter();
  const { isConnected } = useAccount();
  const [idea, setIdea] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedProposal, setGeneratedProposal] = useState<{
    title: string;
    description: string;
    options: string[];
  } | null>(null);

  if (!isConnected) {
    router.push('/');
    return null;
  }

  const handleGenerateProposal = async () => {
    if (!idea.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate AI generation (replace with actual API call)
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setGeneratedProposal({
      title: `Proposal: ${idea.slice(0, 50)}${idea.length > 50 ? '...' : ''}`,
      description: `This proposal aims to ${idea}. The implementation will be carried out in phases to ensure smooth execution and community oversight. All stakeholders will be kept informed throughout the process.`,
      options: ['Approve', 'Reject', 'Abstain', 'Request More Information']
    });
    
    setIsGenerating(false);
  };

  const handleSubmitProposal = async () => {
    if (!generatedProposal) return;
    
    // TODO: Implement actual proposal submission via smart contract
    console.log('Submitting proposal:', generatedProposal);
    
    // Simulate transaction
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <main className="max-w-4xl mx-auto px-6 py-8">
        <Link 
          href="/"
          className="inline-flex items-center text-blue-500 hover:text-blue-400 mb-6"
        >
          <ArrowLeftIcon className="w-5 h-5 mr-2" />
          Back to Proposals
        </Link>

        <div className="bg-gray-800 rounded-lg p-8 shadow-xl">
          <h1 className="text-3xl font-bold text-white mb-2">Create New Proposal</h1>
          <p className="text-gray-400 mb-8">Use AI to generate a comprehensive proposal from your idea</p>

          <div className="space-y-6">
            <div>
              <label htmlFor="idea" className="block text-sm font-medium text-gray-300 mb-2">
                Your Proposal Idea
              </label>
              <textarea
                id="idea"
                rows={4}
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="e.g., Allocate 500 ABST tokens for a marketing campaign to increase community engagement..."
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <button
              onClick={handleGenerateProposal}
              disabled={!idea.trim() || isGenerating}
              className="w-full bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed flex items-center justify-center shadow-lg"
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Generating with AI...
                </>
              ) : (
                <>
                  <SparklesIcon className="w-5 h-5 mr-2" />
                  Generate Proposal Draft
                </>
              )}
            </button>

            {generatedProposal && (
              <div className="mt-8 space-y-6 border-t border-gray-700 pt-8">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Generated Title
                  </label>
                  <input
                    type="text"
                    value={generatedProposal.title}
                    onChange={(e) => setGeneratedProposal({...generatedProposal, title: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Generated Description
                  </label>
                  <textarea
                    rows={6}
                    value={generatedProposal.description}
                    onChange={(e) => setGeneratedProposal({...generatedProposal, description: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Voting Options
                  </label>
                  <div className="space-y-2">
                    {generatedProposal.options.map((option, index) => (
                      <div key={index} className="flex items-center">
                        <input
                          type="text"
                          value={option}
                          onChange={(e) => {
                            const newOptions = [...generatedProposal.options];
                            newOptions[index] = e.target.value;
                            setGeneratedProposal({...generatedProposal, options: newOptions});
                          }}
                          className="flex-1 px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleSubmitProposal}
                  className="w-full bg-green-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-600 shadow-lg"
                >
                  Submit Proposal to DAO
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
