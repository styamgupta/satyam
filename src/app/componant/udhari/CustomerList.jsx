// components/udhari/CustomerList.js (Updated: Phone Removed, Desktop UI Fixed)
import { useState, useRef } from 'react';

// Helper function for consistent date formatting
const formatDate = (dateString) => {
    if (!dateString) return 'None';
    return new Date(dateString).toLocaleDateString();
};

export default function CustomerList({ customers, onEdit, onViewTransactions, onDelete, onRefresh }) {
    const [search, setSearch] = useState('');
    const [longPressId, setLongPressId] = useState(null);
    const pressTimer = useRef(null);
    const hasMoved = useRef(false);

    const filteredCustomers = customers.filter(c =>
        // --- UPDATED: Search only by name ---
        c.name.toLowerCase().includes(search.toLowerCase())
    );

    const calculateBalance = (transactions) => {
        const udhari = transactions
            .filter(t => t.type === 'udhari')
            .reduce((sum, t) => sum + t.amount, 0);

        const jama = transactions
            .filter(t => t.type === 'jama')
            .reduce((sum, t) => sum + t.amount, 0);

        return udhari - jama;
    };

    // --- Long-Press Handlers (No change needed here) ---

    const clearTimer = () => {
        if (pressTimer.current) {
            clearTimeout(pressTimer.current);
            pressTimer.current = null;
        }
    };

    const handlePressStart = (customerId) => {
        clearTimer();
        hasMoved.current = false;
        // If already in delete mode, don't start a new timer
        if (longPressId) return;

        pressTimer.current = setTimeout(() => {
            setLongPressId(customerId); // Trigger delete mode
        }, 800);
    };

    const handlePressEnd = (customer) => {
        const timerActive = pressTimer.current;
        clearTimer();

        // If it was a quick tap AND not in delete mode, trigger the default action (View)
        if (timerActive && !hasMoved.current && !longPressId) {
            onViewTransactions(customer);
        }
    };

    const handlePressMove = () => {
        if (pressTimer.current) {
            clearTimer();
            hasMoved.current = true;
        }
    };

    // Handle Cancel button click
    const handleCancelDelete = (e) => {
        e.stopPropagation(); // Prevent parent events
        clearTimer();
        setLongPressId(null); // Exit delete mode
    };

    // Delete with confirmation (Name added)
    const handleDeleteConfirm = (customerId, customerName) => {
        const confirmMessage = `Are you sure you want to delete customer: ${customerName}? All transactions will be lost.`;

        if (window.confirm(confirmMessage)) {
            if (onDelete) {
                onDelete(customerId);
            }
        }
        setLongPressId(null); // Always reset delete mode
    };

    // --- Event handlers for touch/mouse (No change needed here) ---

    const handleTouchStart = (e, customerId) => {
        e.stopPropagation();
        handlePressStart(customerId);
    };
    
    const handleTouchEnd = (e, customer) => {
        e.stopPropagation();
        handlePressEnd(customer);
    };

    const handleMouseDown = (e, customerId) => {
        e.preventDefault(); 
        e.stopPropagation();
        handlePressStart(customerId);
    };

    const handleMouseUp = (e, customer) => {
        e.preventDefault();
        handlePressEnd(customer);
    };

    const handleMouseLeave = (e) => {
        e.preventDefault();
        clearTimer(); 
    };

    // Default action handler (Only needed if Long-Press fails to trigger View)
    const handleCustomerClick = (customer) => {
        // Only trigger View if not in Long Press mode
        if (!longPressId) {
            onViewTransactions(customer);
        }
    }


    return (
        <div className="select-none bg-gray-900 rounded-lg overflow-hidden shadow-xl text-white">
            <div className="p-4 sm:p-6">
                
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold">Customer List ({filteredCustomers.length})</h2>
                    <button
                        onClick={onRefresh}
                        className="px-3 py-1 bg-blue-600 rounded text-sm hover:bg-blue-700 transition"
                    >
                        Refresh
                    </button>
                </div>

                <input
                    type="text"
                    // --- UPDATED: Placeholder reflects search only by name ---
                    placeholder="Search by name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full p-2 mb-4 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                {filteredCustomers.length === 0 ? (
                    <p className="text-gray-400 text-center py-8">No customers found.</p>
                ) : (
                    <div className="space-y-3">

                        {/* Desktop/Tablet Table View */}
                        <div className="hidden sm:block overflow-x-auto">
                            <table className="w-full table-auto text-left whitespace-nowrap">
                                <thead>
                                    <tr className="bg-gray-800 text-gray-400">
                                        {/* --- UPDATED: Removed Phone column and adjusted widths --- */}
                                        <th className="px-4 py-3 w-3/12">Name</th> 
                                        <th className="px-4 py-3 w-3/12">Last Transaction</th>
                                        <th className="px-4 py-3 w-3/12 text-right">Balance (₹)</th>
                                        <th className="px-4 py-3 w-3/12">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredCustomers.map((customer) => {
                                        const balance = calculateBalance(customer.transactions);
                                        const lastTrans = customer.transactions[customer.transactions.length - 1];
                                        const balanceClass = balance > 0 ? 'text-red-400' : balance < 0 ? 'text-green-400' : 'text-gray-400';
                                        const isLongPressing = longPressId === customer._id;

                                        return (
                                            <tr
                                                key={customer._id}
                                                className={`select-none border-t border-b border-gray-700 hover:bg-gray-800 transition ${isLongPressing ? 'bg-red-900/20' : 'cursor-pointer'}`}
                                            >
                                                {/* --- UPDATED: Array of cells (Name, Last Transaction, Balance) --- */}
                                                {[customer.name, lastTrans ? `${lastTrans.type.toUpperCase()} - ${formatDate(lastTrans.date)}` : 'None', `₹ ${Math.abs(balance).toFixed(2)}`].map((content, index) => (
                                                    <td 
                                                        key={index}
                                                        // index 0 is Name, index 1 is Last Transaction, index 2 is Balance
                                                        className={`px-4 py-3 ${index === 0 ? 'font-medium' : index === 2 ? `text-right font-semibold ${balanceClass}` : 'text-gray-400 text-sm'}`} 
                                                        onMouseDown={(e) => handleMouseDown(e, customer._id)}
                                                        onMouseUp={(e) => handleMouseUp(e, customer)}
                                                        onMouseLeave={handleMouseLeave}
                                                        onClick={() => handleCustomerClick(customer)}
                                                    >
                                                        {content}
                                                    </td>
                                                ))}
                                                
                                                {/* Actions cell */}
                                                <td className="px-4 py-3">
                                                    <div className="flex flex-wrap gap-2">
                                                        <button 
                                                            onClick={(e) => { e.stopPropagation(); onViewTransactions(customer); }} 
                                                            className="px-3 py-1 bg-green-600 rounded text-xs hover:bg-green-700"
                                                        >
                                                            View
                                                        </button>
                                                        {isLongPressing ? (
                                                            <>
                                                                <button 
                                                                    onClick={(e) => { e.stopPropagation(); handleDeleteConfirm(customer._id, customer.name); }} 
                                                                    className="px-3 py-1 bg-red-600 rounded text-xs hover:bg-red-700"
                                                                >
                                                                    Delete
                                                                </button>
                                                                {/* Desktop Cancel Button */}
                                                                <button 
                                                                    onClick={handleCancelDelete}
                                                                    className="px-3 py-1 bg-gray-500 rounded text-xs hover:bg-gray-600"
                                                                >
                                                                    Cancel
                                                                </button>
                                                            </>
                                                        ) : (
                                                            <button 
                                                                onClick={(e) => { e.stopPropagation(); onEdit(customer); }} 
                                                                className="px-3 py-1 bg-blue-600 rounded text-xs hover:bg-blue-700"
                                                            >
                                                                Add
                                                            </button>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile Card View */}
                        <div className="sm:hidden space-y-3">
                            {filteredCustomers.map((customer) => {
                                const balance = calculateBalance(customer.transactions);
                                const lastTrans = customer.transactions[customer.transactions.length - 1];
                                const balanceClass = balance > 0 ? 'text-red-400' : balance < 0 ? 'text-green-400' : 'text-gray-400';
                                const isLongPressing = longPressId === customer._id;

                                return (
                                    <div
                                        key={customer._id}
                                        className={`select-none bg-gray-800 p-3 rounded-lg shadow-md border-l-4 border-gray-700 hover:border-blue-500 transition-colors ${isLongPressing ? 'border-red-500 bg-red-900/10' : ''}`}
                                    >
                                        
                                        {/* Name/Balance area (Touch target) */}
                                        <div 
                                            className="flex justify-between items-start mb-1"
                                            onTouchStart={(e) => handleTouchStart(e, customer._id)}
                                            onTouchEnd={(e) => handleTouchEnd(e, customer)}
                                        >
                                            {/* --- UPDATED: Removed phone span --- */}
                                            <div className="flex flex-col truncate w-3/5">
                                                <span className="text-base font-bold truncate">{customer.name}</span>
                                            </div>
                                            <div className="text-right flex flex-col items-end w-2/5">
                                                <span className={`text-xl font-extrabold ${balanceClass}`}>
                                                    ₹ {Math.abs(balance).toFixed(2)}
                                                </span>
                                                <span className="text-xs text-gray-500">
                                                    {balance > 0 ? 'Owes' : balance < 0 ? 'You Owe' : 'Clear'}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Last Transaction & Actions (Separate from Long-Press area) */}
                                        <div className="flex justify-between items-center pt-2 border-t border-gray-700 mt-2">
                                            <div className="text-xs text-gray-500 truncate mr-2">
                                                Last: {lastTrans ? `${lastTrans.type.toUpperCase()} on ${formatDate(lastTrans.date)}` : 'None'}
                                            </div>
                                            {!isLongPressing && (
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); onEdit(customer); }}
                                                    className="px-3 py-1 bg-blue-600 rounded text-xs font-semibold hover:bg-blue-700 transition flex-shrink-0"
                                                >
                                                    Add Entry
                                                </button>
                                            )}
                                        </div>

                                        {/* Long-Press Delete/Cancel Buttons (Mobile) */}
                                        {isLongPressing && (
                                            <div className="mt-2 pt-2 border-t border-red-600 flex gap-2">
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); handleDeleteConfirm(customer._id, customer.name); }}
                                                    className="flex-1 py-2 bg-red-600 rounded text-sm font-semibold hover:bg-red-700 transition"
                                                >
                                                    Delete Customer
                                                </button>
                                                {/* Mobile Cancel Button */}
                                                <button
                                                    onClick={handleCancelDelete}
                                                    className="flex-1 py-2 bg-gray-500 rounded text-sm font-semibold hover:bg-gray-600 transition"
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}