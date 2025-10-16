'use client';

import Link from 'next/link';
import { PlusIcon } from '@heroicons/react/24/outline';

export function CreateProposalButton() {
  return (
    <Link
      href="/create"
      className="bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 flex items-center space-x-2 shadow-lg"
    >
      <PlusIcon className="w-5 h-5" />
      <span>Create Proposal</span>
    </Link>
  );
}
