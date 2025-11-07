// components/udhari/ViewTransactionsModal.js (New Component for Paginated Transactions)
'use client';
import { useState } from 'react';

export default function ViewTransactionsModal({ customer, onClose }) {
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 20;
  const totalTransactions = customer.transactions.length;
  const totalPages = Math.ceil(totalTransactions / limit);

  // Sort transactions by date descending (newest first)
  const sortedTransactions = [...customer.transactions].sort((a, b) => new Date(b.date) - new Date(a.date));

  // Paginate: Get current page slice
  const startIndex = (currentPage - 1) * limit;
  const endIndex = startIndex + limit;
  const currentTransactions = sortedTransactions.slice(startIndex, endIndex);

  const handleLoadMore = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const calculateRunningBalance = (transactionsUpToIndex) => {
    const upToTrans = sortedTransactions.slice(0, transactionsUpToIndex + 1);
    const udhari = upToTrans.filter(t => t.type === 'udhari').reduce((sum, t) => sum + t.amount, 0);
    const jama = upToTrans.filter(t => t.type === 'jama').reduce((sum, t) => sum + t.amount, 0);
    return udhari - jama;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold">Transactions for {customer.name}</h3>
          <button
            onClick={onClose}
            className="px-3 py-1 bg-gray-600 hover:bg-gray-700 rounded text-sm"
          >
            Close
          </button>
        </div>
        <p className="text-sm text-gray-400 mb-4">Total Transactions: {totalTransactions} | Current Balance: ₹{customer.balance}</p>
        {currentTransactions.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No transactions yet.</p>
        ) : (
          <div className="space-y-2">
            {currentTransactions.map((transaction, index) => {
              const globalIndex = startIndex + index; // Index in full sorted list
              const runningBalance = calculateRunningBalance(globalIndex);
              return (
                <div key={transaction._id || index} className="flex justify-between items-center p-3 bg-gray-800 rounded-md">
                  <div className="flex-1">
                    <div className="font-medium">{transaction.type === 'udhari' ? 'Udhari' : 'Jama'}</div>
                    <div className="text-sm text-gray-400">{new Date(transaction.date).toLocaleDateString()}</div>
                    {transaction.notes && <div className="text-xs text-gray-500 mt-1">{transaction.notes}</div>}
                  </div>
                  <div className="text-right">
                    <div className={`font-bold ${transaction.type === 'udhari' ? 'text-red-400' : 'text-green-400'}`}>
                      ₹{transaction.amount}
                    </div>
                    <div className="text-sm text-gray-400">Balance: ₹{runningBalance}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {currentPage < totalPages && (
          <div className="flex justify-center mt-4">
            <button
              onClick={handleLoadMore}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-md font-medium"
            >
              Load More ({startIndex + currentTransactions.length + 1} - {Math.min(endIndex + limit, totalTransactions)} of {totalTransactions})
            </button>
          </div>
        )}
        {currentPage > 1 && (
          <div className="flex justify-center mt-2">
            <button
              onClick={() => setCurrentPage(1)} // Reset to first page
              className="px-4 py-1 bg-gray-600 hover:bg-gray-700 rounded text-sm"
            >
              Back to First
            </button>
          </div>
        )}
      </div>
    </div>
  );
}