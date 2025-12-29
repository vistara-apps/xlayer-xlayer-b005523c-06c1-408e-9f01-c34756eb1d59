'use client';

import { ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/solid';

interface AssetCardProps {
  chain: 'solana' | 'xlayer';
  symbol: string;
  balance: string;
  usdValue: string;
  change24h: number;
  logo?: string;
}

export function AssetCard({ chain, symbol, balance, usdValue, change24h }: AssetCardProps) {
  const isPositive = change24h >= 0;
  const chainColor = chain === 'solana' ? 'bg-green-500' : 'bg-blue-500';
  const chainName = chain === 'solana' ? 'Solana' : 'X Layer';

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`${chainColor} w-10 h-10 rounded-full flex items-center justify-center text-white font-bold`}>
            {symbol.charAt(0)}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">{symbol}</h3>
            <p className="text-sm text-gray-400">{chainName}</p>
          </div>
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded ${isPositive ? 'bg-green-500' : 'bg-red-500'} bg-opacity-20`}>
          {isPositive ? (
            <ArrowTrendingUpIcon className="h-4 w-4 text-green-500" />
          ) : (
            <ArrowTrendingDownIcon className="h-4 w-4 text-red-500" />
          )}
          <span className={`text-sm font-medium ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
            {isPositive ? '+' : ''}{change24h.toFixed(2)}%
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <div>
          <p className="text-sm text-gray-400">Balance</p>
          <p className="text-2xl font-bold text-white">{balance}</p>
        </div>
        <div>
          <p className="text-sm text-gray-400">USD Value</p>
          <p className="text-lg font-semibold text-blue-500">${usdValue}</p>
        </div>
      </div>
    </div>
  );
}
