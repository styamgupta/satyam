// components/udhari/AddTransactionModal.tsx
'use client';
import { useState } from 'react';

export default function AddTransactionModal({ customer, onSubmit, onClose }) {
  const [transaction, setTransaction] = useState({
    type: 'udhari',
    amount: 0,
    notes: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTransaction(prev => ({
      ...prev,
      [name]: name === 'amount' ? parseFloat(value) || 0 : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (transaction.amount <= 0) return;
    onSubmit(transaction);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-lg p-6 w-full max-w-md">
        <h3 className="text-lg font-bold mb-4">Add Entry for {customer.name}</h3>
        <p className="text-sm text-gray-400 mb-4">Current Balance: ₹{customer.balance}</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Type</label>
            <select
              name="type"
              value={transaction.type}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="udhari">Udhari (Credit Given)</option>
              <option value="jama">Jama (Payment Received)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Amount (₹) *</label>
            <input
              type="number"
              name="amount"
              value={transaction.amount}
              onChange={handleChange}
              min="0"
              step="0.01"
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Notes</label>
            <textarea
              name="notes"
              value={transaction.notes}
              onChange={handleChange}
              rows={2}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-2 pt-4">
            <button
              type="submit"
              className="flex-1 py-2 px-4 bg-blue-600 hover:bg-blue-700 rounded-md font-medium transition-colors"
            >
              Add Entry
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 px-4 bg-gray-600 hover:bg-gray-700 rounded-md font-medium transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}