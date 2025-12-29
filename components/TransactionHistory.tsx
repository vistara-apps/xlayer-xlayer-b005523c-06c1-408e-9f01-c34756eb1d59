'use client';

import { ArrowUpRightIcon, ArrowDownLeftIcon, ArrowsRightLeftIcon } from '@heroicons/react/24/outline';

interface Transaction {
  id: string;
  type: 'bridge' | 'swap' | 'defi' | 'nft';
  chain: 'solana' | 'xlayer';
  timestamp: string;
  status: 'pending' | 'confirmed' | 'failed';
  tokenIn: string;
  tokenOut: string;
  amount: string;
  txHash: string;
}

const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'bridge',
    chain: 'solana',
    timestamp: '2 mins ago',
    status: 'confirmed',
    tokenIn: 'SOL',
    tokenOut: 'SOL',
    amount: '1.5',
    txHash: '0x1234...5678',
  },
  {
    id: '2',
    type: 'swap',
    chain: 'xlayer',
    timestamp: '15 mins ago',
    status: 'confirmed',
    tokenIn: 'OKB',
    tokenOut: 'USDC',
    amount: '100',
    txHash: '0xabcd...efgh',
  },
];

export function TransactionHistory() {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'bridge':
        return <ArrowsRightLeftIcon className="h-5 w-5" />;
      case 'swap':
        return <ArrowUpRightIcon className="h-5 w-5" />;
      default:
        return <ArrowDownLeftIcon className="h-5 w-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'text-green-500';
      case 'pending':
        return 'text-blue-500';
      case 'failed':
        return 'text-red-500';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
      <h2 className="text-xl font-bold text-white mb-6">Recent Transactions</h2>

      <div className="space-y-3">
        {mockTransactions.map((tx) => (
          <div
            key={tx.id}
            className="bg-black border border-gray-700 rounded-lg p-4 hover:border-blue-500 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`${tx.chain === 'solana' ? 'bg-green-500' : 'bg-blue-500'} p-2 rounded-lg`}>
                  {getTypeIcon(tx.type)}
                </div>
                <div>
                  <p className="text-white font-medium capitalize">{tx.type}</p>
                  <p className="text-sm text-gray-400">{tx.timestamp}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white font-medium">
                  {tx.amount} {tx.tokenIn} → {tx.tokenOut}
                </p>
                <p className={`text-sm font-medium ${getStatusColor(tx.status)} capitalize`}>
                  {tx.status}
                </p>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-gray-700">
              <a
                href={`https://www.okx.com/explorer/xlayer/tx/${tx.txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-500 hover:text-blue-400 font-mono"
              >
                {tx.txHash}
              </a>
            </div>
          </div>
        ))}
      </div>

      {mockTransactions.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No transactions yet</p>
        </div>
      )}
    </div>
  );
}
