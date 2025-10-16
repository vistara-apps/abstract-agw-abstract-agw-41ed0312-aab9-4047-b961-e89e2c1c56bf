'use client';

import { useConnect } from 'wagmi';
import { SparklesIcon, ShieldCheckIcon, UserGroupIcon, ChartBarIcon } from '@heroicons/react/24/outline';

export function Hero() {
  const { connect, connectors } = useConnect();

  const handleConnect = () => {
    if (connectors.length > 0) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <div className="text-center py-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-white mb-6">
          AI-Powered Governance for Micro-DAOs
        </h1>
        <p className="text-xl text-gray-400 mb-12">
          Streamline decentralized governance with AI-assisted proposal generation and tokenized voting
        </p>

        <button
          onClick={handleConnect}
          className="bg-green-500 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-green-600 shadow-xl"
        >
          Get Started with Abstract Wallet
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
              <SparklesIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">AI-Assisted Proposals</h3>
            <p className="text-sm text-gray-400">
              Generate comprehensive proposals with AI in seconds
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
              <ShieldCheckIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Secure Voting</h3>
            <p className="text-sm text-gray-400">
              Token-weighted voting on Abstract blockchain
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
              <UserGroupIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Easy Onboarding</h3>
            <p className="text-sm text-gray-400">
              Social login with Abstract Global Wallet
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
              <ChartBarIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Track Progress</h3>
            <p className="text-sm text-gray-400">
              Monitor proposals from draft to execution
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
