'use client';

import { useState } from 'react';
import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline';

interface BatchAction {
  id: string;
  type: 'approve' | 'swap' | 'stake' | 'unstake';
  token: string;
  amount: string;
}

export function BatchTransactionBuilder() {
  const [actions, setActions] = useState<BatchAction[]>([]);
  const [newAction, setNewAction] = useState<Partial<BatchAction>>({
    type: 'swap',
    token: 'OKB',
    amount: '',
  });

  const addAction = () => {
    if (newAction.amount && parseFloat(newAction.amount) > 0) {
      setActions([
        ...actions,
        {
          id: Date.now().toString(),
          type: newAction.type as BatchAction['type'],
          token: newAction.token || 'OKB',
          amount: newAction.amount,
        },
      ]);
      setNewAction({ type: 'swap', token: 'OKB', amount: '' });
    }
  };

  const removeAction = (id: string) => {
    setActions(actions.filter((action) => action.id !== id));
  };

  const executeBatch = async () => {
    console.log('Executing batch:', actions);
  };

  const estimatedGas = actions.length * 0.0005;

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
      <h2 className="text-xl font-bold text-white mb-6">Batch Transactions</h2>

      {/* Add Action Form */}
      <div className="bg-black border border-gray-700 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-medium text-gray-400 mb-3">Add Action</h3>
        <div className="grid grid-cols-3 gap-3">
          <select
            value={newAction.type}
            onChange={(e) => setNewAction({ ...newAction, type: e.target.value as BatchAction['type'] })}
            className="bg-gray-700 text-white px-3 py-2 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="approve">Approve</option>
            <option value="swap">Swap</option>
            <option value="stake">Stake</option>
            <option value="unstake">Unstake</option>
          </select>
          <select
            value={newAction.token}
            onChange={(e) => setNewAction({ ...newAction, token: e.target.value })}
            className="bg-gray-700 text-white px-3 py-2 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="OKB">OKB</option>
            <option value="USDC">USDC</option>
            <option value="USDT">USDT</option>
          </select>
          <input
            type="number"
            value={newAction.amount}
            onChange={(e) => setNewAction({ ...newAction, amount: e.target.value })}
            placeholder="Amount"
            className="bg-gray-700 text-white px-3 py-2 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          onClick={addAction}
          className="mt-3 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 transition-colors"
        >
          <PlusIcon className="h-5 w-5" />
          Add to Batch
        </button>
      </div>

      {/* Actions List */}
      <div className="space-y-2 mb-4">
        {actions.map((action, index) => (
          <div
            key={action.id}
            className="bg-black border border-gray-700 rounded-lg p-3 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold">
                {index + 1}
              </span>
              <div>
                <p className="text-white font-medium capitalize">{action.type}</p>
                <p className="text-sm text-gray-400">
                  {action.amount} {action.token}
                </p>
              </div>
            </div>
            <button
              onClick={() => removeAction(action.id)}
              className="text-red-500 hover:text-red-400 p-2"
            >
              <TrashIcon className="h-5 w-5" />
            </button>
          </div>
        ))}
      </div>

      {actions.length > 0 && (
        <>
          {/* Gas Estimate */}
          <div className="bg-black border border-gray-700 rounded-lg p-4 mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Total Actions</span>
              <span className="text-white font-medium">{actions.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Estimated Gas (OKB)</span>
              <span className="text-green-500 font-medium">~${estimatedGas.toFixed(4)}</span>
            </div>
          </div>

          {/* Execute Button */}
          <button
            onClick={executeBatch}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-lg transition-colors"
          >
            Execute Batch ({actions.length} actions)
          </button>
        </>
      )}

      {actions.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-400">No actions added yet</p>
        </div>
      )}
    </div>
  );
}
