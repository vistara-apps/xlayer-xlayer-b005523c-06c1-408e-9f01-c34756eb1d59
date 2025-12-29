'use client';

import { useState } from 'react';
import { ArrowsUpDownIcon } from '@heroicons/react/24/outline';

export function BridgeForm() {
  const [fromChain, setFromChain] = useState<'solana' | 'xlayer'>('solana');
  const [amount, setAmount] = useState('');
  const [selectedToken, setSelectedToken] = useState('SOL');

  const toggleChains = () => {
    setFromChain(fromChain === 'solana' ? 'xlayer' : 'solana');
  };

  const handleBridge = async () => {
    // Bridge logic will be implemented here
    console.log('Bridging', amount, selectedToken, 'from', fromChain);
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
      <h2 className="text-xl font-bold text-white mb-6">Bridge Assets</h2>

      <div className="space-y-4">
        {/* From Chain */}
        <div className="bg-black border border-gray-700 rounded-lg p-4">
          <label className="text-sm text-gray-400 mb-2 block">From</label>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`${fromChain === 'solana' ? 'bg-green-500' : 'bg-blue-500'} w-8 h-8 rounded-full`}></div>
              <span className="text-white font-medium">
                {fromChain === 'solana' ? 'Solana' : 'X Layer'}
              </span>
            </div>
            <select
              value={selectedToken}
              onChange={(e) => setSelectedToken(e.target.value)}
              className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="SOL">SOL</option>
              <option value="USDC">USDC</option>
              <option value="USDT">USDT</option>
            </select>
          </div>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full bg-transparent text-3xl text-white font-bold mt-4 focus:outline-none"
          />
          <p className="text-sm text-gray-400 mt-2">Balance: 0.00 {selectedToken}</p>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <button
            onClick={toggleChains}
            className="bg-gray-700 hover:bg-gray-600 p-3 rounded-full border border-gray-600 transition-colors"
          >
            <ArrowsUpDownIcon className="h-6 w-6 text-white" />
          </button>
        </div>

        {/* To Chain */}
        <div className="bg-black border border-gray-700 rounded-lg p-4">
          <label className="text-sm text-gray-400 mb-2 block">To</label>
          <div className="flex items-center gap-3">
            <div className={`${fromChain === 'solana' ? 'bg-blue-500' : 'bg-green-500'} w-8 h-8 rounded-full`}></div>
            <span className="text-white font-medium">
              {fromChain === 'solana' ? 'X Layer' : 'Solana'}
            </span>
          </div>
          <p className="text-3xl text-white font-bold mt-4">{amount || '0.00'}</p>
          <p className="text-sm text-gray-400 mt-2">You will receive: {amount || '0.00'} {selectedToken}</p>
        </div>

        {/* Fee Info */}
        <div className="bg-black border border-gray-700 rounded-lg p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Bridge Fee</span>
            <span className="text-white">0.1%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Gas Fee (OKB)</span>
            <span className="text-green-500">~$0.001</span>
          </div>
          <div className="flex justify-between text-sm font-medium pt-2 border-t border-gray-700">
            <span className="text-white">Total Fee</span>
            <span className="text-white">~$0.05</span>
          </div>
        </div>

        {/* Bridge Button */}
        <button
          onClick={handleBridge}
          disabled={!amount || parseFloat(amount) <= 0}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-500 text-white font-bold py-4 rounded-lg transition-colors"
        >
          Bridge Assets
        </button>
      </div>
    </div>
  );
}
