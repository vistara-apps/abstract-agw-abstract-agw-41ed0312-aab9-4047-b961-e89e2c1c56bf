import { type Address } from 'viem';

// Abstract Testnet Contract Addresses
export const CONTRACTS = {
  // TODO: Deploy actual governance contract and update these addresses
  GOVERNANCE: '0x0000000000000000000000000000000000000000' as Address,
  GOVERNANCE_TOKEN: '0x0000000000000000000000000000000000000000' as Address,
} as const;

// Governance Contract ABI (simplified)
export const GOVERNANCE_ABI = [
  {
    name: 'createProposal',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'title', type: 'string' },
      { name: 'description', type: 'string' },
      { name: 'options', type: 'string[]' },
    ],
    outputs: [{ name: 'proposalId', type: 'uint256' }],
  },
  {
    name: 'castVote',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'proposalId', type: 'uint256' },
      { name: 'optionIndex', type: 'uint256' },
    ],
    outputs: [],
  },
  {
    name: 'getProposal',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'proposalId', type: 'uint256' }],
    outputs: [
      { name: 'title', type: 'string' },
      { name: 'description', type: 'string' },
      { name: 'proposer', type: 'address' },
      { name: 'startTime', type: 'uint256' },
      { name: 'endTime', type: 'uint256' },
      { name: 'status', type: 'uint8' },
    ],
  },
] as const;
