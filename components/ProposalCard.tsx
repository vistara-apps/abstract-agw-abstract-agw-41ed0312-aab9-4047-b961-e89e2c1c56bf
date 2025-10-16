'use client';

import { useState } from 'react';
import { ClockIcon, UserIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

interface Proposal {
  id: string;
  title: string;
  description: string;
  status: 'active' | 'passed' | 'rejected';
  votesFor: number;
  votesAgainst: number;
  totalVotes: number;
  endTime: number;
  proposer: string;
}

interface ProposalCardProps {
  proposal: Proposal;
}

export function ProposalCard({ proposal }: ProposalCardProps) {
  const [hasVoted, setHasVoted] = useState(false);
  const [isVoting, setIsVoting] = useState(false);

  const percentFor = (proposal.votesFor / proposal.totalVotes) * 100;
  const percentAgainst = (proposal.votesAgainst / proposal.totalVotes) * 100;
  
  const timeLeft = proposal.endTime - Date.now();
  const daysLeft = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hoursLeft = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  const handleVote = async (voteFor: boolean) => {
    setIsVoting(true);
    
    // TODO: Implement actual voting via smart contract
    console.log('Voting:', voteFor ? 'For' : 'Against', 'on proposal', proposal.id);
    
    // Simulate transaction
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setHasVoted(true);
    setIsVoting(false);
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-white mb-2">{proposal.title}</h3>
          <p className="text-gray-400 text-sm">{proposal.description}</p>
        </div>
        <div className="ml-4">
          <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium bg-green-500 text-white">
            Active
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-6 text-sm text-gray-400 mb-6">
        <div className="flex items-center">
          <UserIcon className="w-4 h-4 mr-1" />
          <span>{proposal.proposer}</span>
        </div>
        <div className="flex items-center">
          <ClockIcon className="w-4 h-4 mr-1" />
          <span>{daysLeft}d {hoursLeft}h left</span>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div>
          <div className="flex items-center justify-between text-sm mb-1">
            <span className="text-green-500 font-medium">For ({percentFor.toFixed(1)}%)</span>
            <span className="text-gray-400">{proposal.votesFor.toLocaleString()} votes</span>
          </div>
          <div className="w-full bg-gray-700 rounded-lg h-2">
            <div 
              className="bg-green-500 h-2 rounded-lg transition-all"
              style={{ width: `${percentFor}%` }}
            ></div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-sm mb-1">
            <span className="text-red-500 font-medium">Against ({percentAgainst.toFixed(1)}%)</span>
            <span className="text-gray-400">{proposal.votesAgainst.toLocaleString()} votes</span>
          </div>
          <div className="w-full bg-gray-700 rounded-lg h-2">
            <div 
              className="bg-red-500 h-2 rounded-lg transition-all"
              style={{ width: `${percentAgainst}%` }}
            ></div>
          </div>
        </div>
      </div>

      {!hasVoted ? (
        <div className="flex space-x-3">
          <button
            onClick={() => handleVote(true)}
            disabled={isVoting}
            className="flex-1 bg-green-500 text-white px-4 py-3 rounded-lg font-medium hover:bg-green-600 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isVoting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <CheckCircleIcon className="w-5 h-5 mr-2" />
                Vote For
              </>
            )}
          </button>
          <button
            onClick={() => handleVote(false)}
            disabled={isVoting}
            className="flex-1 bg-red-500 text-white px-4 py-3 rounded-lg font-medium hover:bg-red-600 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isVoting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <XCircleIcon className="w-5 h-5 mr-2" />
                Vote Against
              </>
            )}
          </button>
        </div>
      ) : (
        <div className="bg-gray-900 border border-green-500 rounded-lg px-4 py-3 text-center">
          <p className="text-green-500 font-medium">✓ You have voted on this proposal</p>
        </div>
      )}
    </div>
  );
}
