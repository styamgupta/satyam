// components/udhari/AddTransactionModal.jsx (Updated for Mobile Keyboards)
'use client';
import { useState } from 'react';

export default function AddTransactionModal({ customer, onSubmit, onClose }) {
    const [transaction, setTransaction] = useState({
        type: 'udhari',
        amount: 0,
        notes: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTransaction(prev => ({
            ...prev,
            [name]: name === 'amount' ? parseFloat(value) || 0 : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (transaction.amount <= 0) return;
        
        setIsSubmitting(true); 
        try {
            await onSubmit(transaction); 
        } catch (error) {
            console.error('Submit error:', error);
        } finally {
            setIsSubmitting(false); 
        }
    };

    return (
        // 1. Modal Wrapper: items-center को हटाकर flex-col और min-h-screen का उपयोग
        // यह सुनिश्चित करता है कि कीबोर्ड खुलने पर Modal ऊपर की ओर धकेल दिया जाए
        <div className="select-none fixed inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-start min-h-screen z-50 p-4 pt-10 sm:pt-4">
            
            {/* 2. Modal Content: max-h-full और overflow-y-auto जोड़ें */}
            <div className="bg-gray-900 rounded-lg p-6 w-full max-w-md max-h-full overflow-y-auto">
                <h3 className="text-lg font-bold mb-4">Add Entry for {customer.name}</h3>
                {/* Note: Assuming customer.balance is passed correctly, 
                    otherwise it should be calculated in the parent component. */}
                <p className="text-sm text-gray-400 mb-4">Current Balance: ₹{customer.balance}</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Type</label>
                        <select
                            name="type"
                            value={transaction.type}
                            onChange={handleChange}
                            disabled={isSubmitting} 
                            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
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
                            // If amount is 0, show empty string to allow quick input
                            value={transaction.amount === 0 ? '' : transaction.amount}
                            onChange={handleChange}
                            min="0"
                            step="0.01"
                            disabled={isSubmitting}
                            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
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
                            disabled={isSubmitting}
                            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                        />
                    </div>
                    <div className="flex gap-2 pt-4">
                        <button
                            type="submit"
                            disabled={isSubmitting || transaction.amount <= 0}
                            className="flex-1 py-2 px-4 bg-blue-600 hover:bg-blue-700 rounded-md font-medium transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="inline-block h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                    Adding...
                                </>
                            ) : (
                                'Add Entry'
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="flex-1 py-2 px-4 bg-gray-600 hover:bg-gray-700 rounded-md font-medium transition-colors disabled:opacity-50"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}