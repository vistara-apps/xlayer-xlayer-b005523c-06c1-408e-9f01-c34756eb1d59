'use client';

import { BanknotesIcon, ChartBarIcon } from '@heroicons/react/24/outline';

interface DeFiProtocolCardProps {
  name: string;
  type: 'lending' | 'farming';
  apy: string;
  tvl: string;
  userDeposit?: string;
}

export function DeFiProtocolCard({ name, type, apy, tvl, userDeposit }: DeFiProtocolCardProps) {
  const icon = type === 'lending' ? BanknotesIcon : ChartBarIcon;
  const Icon = icon;

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-blue-500 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="bg-blue-500 p-3 rounded-lg">
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">{name}</h3>
            <p className="text-sm text-gray-400 capitalize">{type}</p>
          </div>
        </div>
        <div className="bg-green-500 bg-opacity-20 px-3 py-1 rounded-lg">
          <p className="text-green-500 font-bold">{apy}% APY</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-sm text-gray-400">Total Value Locked</span>
          <span className="text-sm text-white font-medium">${tvl}</span>
        </div>
        {userDeposit && (
          <div className="flex justify-between">
            <span className="text-sm text-gray-400">Your Deposit</span>
            <span className="text-sm text-blue-500 font-medium">${userDeposit}</span>
          </div>
        )}
      </div>

      <button className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded-lg transition-colors">
        {userDeposit ? 'Manage Position' : 'Deposit Now'}
      </button>
    </div>
  );
}
