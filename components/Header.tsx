'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { ArrowsRightLeftIcon } from '@heroicons/react/24/outline';

export function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const { publicKey } = useWallet();

  return (
    <header className="bg-black border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500 p-2 rounded-lg">
              <ArrowsRightLeftIcon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">MultiChain Maestro</h1>
              <p className="text-sm text-gray-400">X Layer & Solana Bridge</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* X Layer Wallet */}
            <div>
              {isConnected ? (
                <div className="flex items-center gap-2">
                  <div className="bg-gray-800 px-4 py-2 rounded-lg border border-gray-700">
                    <p className="text-xs text-gray-400">X Layer</p>
                    <p className="text-sm text-white font-mono">
                      {address?.slice(0, 6)}...{address?.slice(-4)}
                    </p>
                  </div>
                  <button
                    onClick={() => disconnect()}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Disconnect
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => connect({ connector: connectors[0] })}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Connect X Layer
                </button>
              )}
            </div>

            {/* Solana Wallet */}
            <div className="solana-wallet-button">
              <WalletMultiButton />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
