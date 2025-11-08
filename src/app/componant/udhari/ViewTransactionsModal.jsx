'use client';
import { useState } from 'react';
import { toast } from 'react-toastify';

export default function ViewTransactionsModal({ customer, onClose, onRefresh }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [editingTransId, setEditingTransId] = useState(null); 
  const [editForm, setEditForm] = useState({ type: '', amount: 0, notes: '' }); 
  const [showActionsFor, setShowActionsFor] = useState(null); 
  const limit = 20;
  // Use local state for transactions to enable instant updates
  const [localTransactions, setLocalTransactions] = useState(customer.transactions || []);

  const totalTransactions = localTransactions.length;
  const totalPages = Math.ceil(totalTransactions / limit);

  // Re-sort on localTransactions change
  const sortedTransactions = [...localTransactions].sort((a, b) => new Date(b.date) - new Date(a.date));

  // Paginate: Get current page slice
  const startIndex = (currentPage - 1) * limit;
  const endIndex = startIndex + limit;
  const currentTransactions = sortedTransactions.slice(startIndex, endIndex);

  const handleLoadMore = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const calculateRunningBalance = (globalIndex) => {
    // Calculate balance based on the current sortedTransactions list up to this index
    const upToTrans = sortedTransactions.slice(globalIndex); // Slice from the current transaction backwards to the beginning
    
    // Reverse the slice to calculate running balance correctly from newest to oldest
    let runningBalance = 0;
    for (let i = 0; i < sortedTransactions.length; i++) {
        const trans = sortedTransactions[i];
        if (trans.type === 'udhari') {
            runningBalance += trans.amount;
        } else {
            runningBalance -= trans.amount;
        }
        // Stop once we hit the transaction we are viewing
        if (i === globalIndex) return runningBalance;
    }
    return 0;
  };


  // Toggle actions visibility on row click (responsive: tap on mobile)
  const toggleActions = (transId) => {
    // If we click on the row that's already showing actions, close them.
    // Otherwise, show actions for the clicked row.
    setShowActionsFor(showActionsFor === transId ? null : transId);
    if (editingTransId) cancelEdit(); // Close edit if open
  };

  // Start editing a transaction
  const startEdit = (transaction) => {
    setEditForm({
      type: transaction.type,
      amount: transaction.amount,
      notes: transaction.notes || ''
    });
    setEditingTransId(transaction._id || transaction.id); 
    setShowActionsFor(null); 
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingTransId(null);
    setEditForm({ type: '', amount: 0, notes: '' });
  };

  // Save edit (API call + instant local update + CLOSE MODAL)
  const saveEdit = async (transId) => {
    if (editForm.amount <= 0) return;
    
    // Basic validation to prevent unnecessary API calls
    const originalTransaction = localTransactions.find(t => (t._id || t.id) === transId);
    if (!originalTransaction) return;

    try {
      const response = await fetch(`/api/customers/${customer._id}/transactions/${transId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      });

      if (response.ok) {
        const updatedTrans = await response.json(); 
        setLocalTransactions(prev => prev.map(t => 
          (t._id || t.id) === transId ? { ...t, ...updatedTrans } : t
        ));
        toast.success('Transaction updated successfully!', { position: 'top-center' });
        cancelEdit();
        // 🌟 RUN: Close the modal on successful edit
        if (onClose) onClose(); 
      } else {
        const errorText = await response.text();
        toast.error(`Failed to update: ${errorText}`, { position: 'top-center' });
      }
    } catch (error) {
      console.error('Update error:', error);
      toast.error('Error updating transaction.', { position: 'top-center' });
    }
    // Still call onRefresh for full sync (outside of try/catch if modal remains open)
    // Since we are closing, onRefresh will happen when the parent re-renders.
    // if (onRefresh) onRefresh(); 
  };

  // Delete transaction (confirm + API + instant local update + CLOSE MODAL)
  const handleDelete = async (transId) => {
    if (!confirm('Are you sure you want to delete this transaction?')) return;
    try {
      const response = await fetch(`/api/customers/${customer._id}/transactions/${transId}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        setLocalTransactions(prev => prev.filter(t => (t._id || t.id) !== transId));
        toast.success('Transaction deleted successfully!', { position: 'top-center' });
        setShowActionsFor(null); 
        // 🌟 RUN: Close the modal on successful delete
        if (onClose) onClose(); 
      } else {
        const errorText = await response.text();
        toast.error(`Failed to delete: ${errorText}`, { position: 'top-center' });
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Error deleting transaction.', { position: 'top-center' });
    }
    // if (onRefresh) onRefresh(); // Called via parent re-render after onClose
  };

  // Edit form change handler
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [name]: name === 'amount' ? parseFloat(value) || 0 : value
    }));
  };

  return (
    <div style={{ top: '4rem', height: 'calc(100vh - 4rem)' }} className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-0 sm:p-4"> 
      <div className="bg-gray-900 rounded-none sm:rounded-lg p-4 w-full max-w-full sm:max-w-3xl h-full sm:h-[90vh] overflow-y-auto"> 
        
        {/* Header and Close Button */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2 border-b border-gray-700 pb-3 sticky top-0 bg-gray-900 z-10">
          <h3 className="text-xl sm:text-2xl font-extrabold text-white">Ledger: {customer.name}</h3>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-gray-600 hover:bg-gray-700 rounded-lg text-sm transition" 
          >
            Close
          </button>
        </div>
        
        {/* Summary Info */}
        <div className='mb-4 text-white'>
            <p className="text-sm text-gray-400">Total Records: {totalTransactions}</p>
            <p className="text-md font-semibold mt-1">
                Current Total Balance: 
                <span className={`ml-2 ${customer.balance > 0 ? 'text-red-400' : 'text-green-400'}`}>
                    ₹{Math.abs(customer.balance).toFixed(2)}
                </span>
            </p>
        </div>

        {/* Transaction List */}
        {currentTransactions.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No transactions yet.</p>
        ) : (
          <div className="space-y-3">
            {currentTransactions.map((transaction, index) => {
              const globalIndex = startIndex + index;
              // Note: Running balance logic might need full data to be perfectly accurate across pagination
              const runningBalance = calculateRunningBalance(globalIndex); 
              const transId = transaction._id || transaction.id;
              const isEditing = editingTransId === transId;
              const showActions = showActionsFor === transId; 
              const transTypeClass = transaction.type === 'udhari' ? 'text-red-400 bg-red-900/20' : 'text-green-400 bg-green-900/20';

              if (isEditing) {
                // Edit Form Row
                return (
                  <div key={transId} className="p-3 bg-gray-800 rounded-lg shadow-xl border-2 border-yellow-500 space-y-3">
                    <p className='text-xs text-yellow-400 font-semibold'>Editing Transaction: {transaction.date.toLocaleString()}</p>
                    <div className="flex flex-wrap gap-2 items-center">
                      {/* Type Select */}
                      <select
                        name="type"
                        value={editForm.type}
                        onChange={handleEditChange}
                        className="px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm w-full sm:w-auto"
                      >
                        <option value="udhari">Udhari (Due)</option>
                        <option value="jama">Jama (Paid)</option>
                      </select>
                      {/* Amount Input */}
                      <input
                        type="number"
                        name="amount"
                        value={editForm.amount === 0 ? '' : editForm.amount}
                        onChange={handleEditChange}
                        min="0"
                        placeholder='Amount'
                        className="px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm w-full sm:w-24"
                      />
                      {/* Notes Input */}
                      <input
                        type="text"
                        name="notes"
                        value={editForm.notes}
                        onChange={handleEditChange}
                        placeholder="Notes..."
                        className="px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm flex-1 w-full"
                      />
                    </div>
                    {/* Action Buttons */}
                    <div className="flex gap-3 justify-center pt-2 border-t border-gray-700">
                      <button
                        onClick={() => saveEdit(transId)}
                        className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded text-sm font-semibold"
                        disabled={editForm.amount <= 0}
                      >
                        Save Changes
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded text-sm font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                );
              }

              // Display Row (clickable for actions, mobile card layout)
              return (
                <div 
                  key={transId} 
                  className="p-3 bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-700 transition-colors shadow-md"
                  onClick={() => toggleActions(transId)} // Click to toggle actions
                >
                    <div className="flex justify-between items-center pb-2 border-b border-gray-700/50">
                        {/* Left: Type, Date, Notes */}
                        <div className="flex flex-col flex-1 min-w-0">
                            <span className={`font-bold text-base px-2 py-0.5 rounded-md w-fit ${transTypeClass}`}>
                                {transaction.type === 'udhari' ? 'Udhari' : 'Jama'}
                            </span>
                            <span className="text-xs text-gray-500 mt-1">
                              {new Date(transaction.date).toLocaleString()}
                            </span>
                            {transaction.notes && <p className="text-sm text-gray-300 truncate mt-1">{transaction.notes}</p>}
                        </div>
                        {/* Right: Amount & Running Balance */}
                        <div className="text-right ml-4">
                            <div className={`font-extrabold text-xl ${transTypeClass}`}>
                                ₹{transaction.amount}
                            </div>
                            <div className="text-xs text-gray-400 mt-1">Balance: ₹{runningBalance.toFixed(2)}</div>
                        </div>
                    </div>

                    {/* Actions: Show only on click */}
                    {showActions && (
                      <div className="flex gap-3 justify-end mt-2">
                        <button
                          onClick={(e) => { e.stopPropagation(); startEdit(transaction); }} 
                          className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-xs font-semibold"
                        >
                          Edit
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleDelete(transId); }} 
                          className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-xs font-semibold"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                </div>
              );
            })}
          </div>
        )}
        
        {/* Load More Pagination */}
        {currentPage < totalPages && (
          <div className="flex justify-center mt-4">
            <button
              onClick={handleLoadMore}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-md font-medium text-sm sm:text-base"
            >
              Load More ({Math.min(endIndex, totalTransactions)} of {totalTransactions})
            </button>
          </div>
        )}
        {currentPage > 1 && (
          <div className="flex justify-center mt-2">
            <button
              onClick={() => setCurrentPage(1)}
              className="px-4 py-1 bg-gray-600 hover:bg-gray-700 rounded text-sm"
            >
              Back to Start
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
                  