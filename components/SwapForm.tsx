'use client';

import { useState } from 'react';
import { ArrowsUpDownIcon } from '@heroicons/react/24/outline';

export function SwapForm() {
  const [tokenIn, setTokenIn] = useState('OKB');
  const [tokenOut, setTokenOut] = useState('USDC');
  const [amountIn, setAmountIn] = useState('');
  const [amountOut, setAmountOut] = useState('');

  const handleSwap = () => {
    const temp = tokenIn;
    setTokenIn(tokenOut);
    setTokenOut(temp);
    setAmountIn(amountOut);
    setAmountOut(amountIn);
  };

  const handleSwapExecute = async () => {
    console.log('Swapping', amountIn, tokenIn, 'for', tokenOut);
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
      <h2 className="text-xl font-bold text-white mb-6">Swap on X Layer</h2>

      <div className="space-y-4">
        {/* Token In */}
        <div className="bg-black border border-gray-700 rounded-lg p-4">
          <label className="text-sm text-gray-400 mb-2 block">You Pay</label>
          <div className="flex items-center justify-between mb-3">
            <select
              value={tokenIn}
              onChange={(e) => setTokenIn(e.target.value)}
              className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="OKB">OKB</option>
              <option value="USDC">USDC</option>
              <option value="USDT">USDT</option>
              <option value="WETH">WETH</option>
            </select>
          </div>
          <input
            type="number"
            value={amountIn}
            onChange={(e) => setAmountIn(e.target.value)}
            placeholder="0.00"
            className="w-full bg-transparent text-3xl text-white font-bold focus:outline-none"
          />
          <p className="text-sm text-gray-400 mt-2">Balance: 0.00 {tokenIn}</p>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <button
            onClick={handleSwap}
            className="bg-gray-700 hover:bg-gray-600 p-3 rounded-full border border-gray-600 transition-colors"
          >
            <ArrowsUpDownIcon className="h-6 w-6 text-white" />
          </button>
        </div>

        {/* Token Out */}
        <div className="bg-black border border-gray-700 rounded-lg p-4">
          <label className="text-sm text-gray-400 mb-2 block">You Receive</label>
          <div className="flex items-center justify-between mb-3">
            <select
              value={tokenOut}
              onChange={(e) => setTokenOut(e.target.value)}
              className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="USDC">USDC</option>
              <option value="USDT">USDT</option>
              <option value="OKB">OKB</option>
              <option value="WETH">WETH</option>
            </select>
          </div>
          <p className="text-3xl text-white font-bold">{amountOut || '0.00'}</p>
          <p className="text-sm text-gray-400 mt-2">~${amountOut || '0.00'}</p>
        </div>

        {/* Swap Details */}
        <div className="bg-black border border-gray-700 rounded-lg p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Rate</span>
            <span className="text-white">1 {tokenIn} = 1.00 {tokenOut}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Slippage</span>
            <span className="text-white">0.5%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Gas Fee (OKB)</span>
            <span className="text-green-500">~$0.0005</span>
          </div>
        </div>

        {/* Swap Execute Button */}
        <button
          onClick={handleSwapExecute}
          disabled={!amountIn || parseFloat(amountIn) <= 0}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-500 text-white font-bold py-4 rounded-lg transition-colors"
        >
          Swap Tokens
        </button>
      </div>
    </div>
  );
}
