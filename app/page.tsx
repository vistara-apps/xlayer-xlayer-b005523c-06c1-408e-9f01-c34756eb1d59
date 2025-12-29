'use client';

import { Header } from '@/components/Header';
import { AssetCard } from '@/components/AssetCard';
import { BridgeForm } from '@/components/BridgeForm';
import { SwapForm } from '@/components/SwapForm';
import { TransactionHistory } from '@/components/TransactionHistory';
import { BatchTransactionBuilder } from '@/components/BatchTransactionBuilder';
import { DeFiProtocolCard } from '@/components/DeFiProtocolCard';
import { useState } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'bridge' | 'swap' | 'batch' | 'defi'>('bridge');

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Portfolio Overview */}
        <section className="mb-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">Portfolio Overview</h2>
            <p className="text-gray-400">Total Value: <span className="text-blue-500 font-bold text-xl">$12,450.00</span></p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AssetCard
              chain="solana"
              symbol="SOL"
              balance="5.234"
              usdValue="1,234.56"
              change24h={2.45}
            />
            <AssetCard
              chain="xlayer"
              symbol="OKB"
              balance="125.50"
              usdValue="6,275.00"
              change24h={-1.23}
            />
            <AssetCard
              chain="xlayer"
              symbol="USDC"
              balance="3,450.00"
              usdValue="3,450.00"
              change24h={0.01}
            />
            <AssetCard
              chain="solana"
              symbol="USDT"
              balance="1,490.44"
              usdValue="1,490.44"
              change24h={-0.02}
            />
          </div>
        </section>

        {/* Main Actions */}
        <section className="mb-8">
          <div className="bg-black border border-gray-800 rounded-lg p-2 inline-flex gap-2 mb-6">
            <button
              onClick={() => setActiveTab('bridge')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'bridge'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Bridge
            </button>
            <button
              onClick={() => setActiveTab('swap')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'swap'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Swap
            </button>
            <button
              onClick={() => setActiveTab('batch')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'batch'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Batch
            </button>
            <button
              onClick={() => setActiveTab('defi')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'defi'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              DeFi
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              {activeTab === 'bridge' && <BridgeForm />}
              {activeTab === 'swap' && <SwapForm />}
              {activeTab === 'batch' && <BatchTransactionBuilder />}
              {activeTab === 'defi' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white">DeFi Protocols on X Layer</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <DeFiProtocolCard
                      name="OKX Lend"
                      type="lending"
                      apy="8.5"
                      tvl="45.2M"
                      userDeposit="1,250.00"
                    />
                    <DeFiProtocolCard
                      name="X Layer Farm"
                      type="farming"
                      apy="12.3"
                      tvl="28.7M"
                    />
                    <DeFiProtocolCard
                      name="Stable Vault"
                      type="lending"
                      apy="6.2"
                      tvl="67.8M"
                    />
                    <DeFiProtocolCard
                      name="Liquidity Pool"
                      type="farming"
                      apy="15.7"
                      tvl="19.4M"
                      userDeposit="500.00"
                    />
                  </div>
                </div>
              )}
            </div>

            <div>
              <TransactionHistory />
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Why MultiChain Maestro?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <div className="bg-blue-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Ultra-Low Fees</h3>
              <p className="text-gray-400 text-sm">
                Leverage X Layer's negligible gas costs for all transactions. Bridge and swap for less than $0.001.
              </p>
            </div>

            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Lightning Fast</h3>
              <p className="text-gray-400 text-sm">
                5,000 TPS capability with instant finality. Your transactions confirm in seconds, not minutes.
              </p>
            </div>

            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <div className="bg-red-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🔗</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Multi-Chain</h3>
              <p className="text-gray-400 text-sm">
                Seamlessly manage assets across Solana and X Layer from a single, unified interface.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-gray-800 pt-8 mt-12">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">
                Built on <span className="text-blue-500 font-medium">X Layer</span> - OKX's L2 Solution
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Chain ID: 196 | Gas Token: OKB
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href="https://www.okx.com/explorer/xlayer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-500 text-sm transition-colors"
              >
                Explorer
              </a>
              <a
                href="https://docs.xlayer.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-500 text-sm transition-colors"
              >
                Docs
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
