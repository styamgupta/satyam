import { useState } from 'react';

// Helper function for consistent date formatting
const formatDate = (dateString) => {
  if (!dateString) return 'None';
  return new Date(dateString).toLocaleDateString();
};

export default function CustomerList({ customers, onEdit, onViewTransactions, onRefresh }) {
  const [search, setSearch] = useState('');

  // 1. Filtering Logic
  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  // 2. Balance Calculation Logic: Positive balance = Customer owes you (Udhari)
  const calculateBalance = (transactions) => {
    const udhari = transactions
      .filter(t => t.type === 'udhari')
      .reduce((sum, t) => sum + t.amount, 0);

    const jama = transactions
      .filter(t => t.type === 'jama')
      .reduce((sum, t) => sum + t.amount, 0);

    return udhari - jama;
  };

  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden shadow-xl text-white">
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
        
        {/* Search Input */}
        <input
          type="text"
          placeholder="Search by name or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 mb-4 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Conditional Rendering of Lists/Cards */}
        {filteredCustomers.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No customers found.</p>
        ) : (
          <div className="space-y-3">
            
            {/* Desktop/Tablet Table View */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full table-auto text-left whitespace-nowrap">
                <thead>
                  <tr className="bg-gray-800 text-gray-400">
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Phone</th>
                    <th className="px-4 py-3">Last Transaction</th>
                    <th className="px-4 py-3 text-right">Balance (₹)</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.map((customer) => {
                    const balance = calculateBalance(customer.transactions);
                    const lastTrans = customer.transactions[customer.transactions.length - 1];
                    // Red for Due (Udhari), Green for Credit (Jama)
                    const balanceClass = balance > 0 ? 'text-red-400' : balance < 0 ? 'text-green-400' : 'text-gray-400';
                    
                    return (
                      <tr key={customer._id} className="border-t border-gray-700 hover:bg-gray-800 transition">
                        <td className="px-4 py-3 font-medium">{customer.name}</td>
                        <td className="px-4 py-3 text-gray-400">{customer.phone}</td>
                        <td className="px-4 py-3 text-sm text-gray-400">
                          {lastTrans ? `${lastTrans.type.toUpperCase()} - ${formatDate(lastTrans.date)}` : 'None'}
                        </td>
                        <td className={`px-4 py-3 text-right font-semibold ${balanceClass}`}>
                          ₹ {Math.abs(balance).toFixed(2)}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <button
                              onClick={() => onViewTransactions(customer)}
                              className="px-3 py-1 bg-green-600 rounded text-xs hover:bg-green-700"
                            >
                              View
                            </button>
                            <button
                              onClick={() => onEdit(customer)}
                              className="px-3 py-1 bg-blue-600 rounded text-xs hover:bg-blue-700"
                            >
                              Add
                            </button>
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

                return (
                  <div 
                    key={customer._id} 
                    className="bg-gray-800 p-4 rounded-lg shadow-md border-l-4 border-gray-700 hover:border-blue-500 transition-colors"
                  >
                    <div className="flex justify-between items-center mb-2" onClick={() => onViewTransactions(customer)}>
                      <div className="flex flex-col">
                        <span className="text-lg font-bold">{customer.name}</span>
                        <span className="text-sm text-gray-400">{customer.phone}</span>
                      </div>
                      <div className="text-right">
                        <span className={`text-xl font-extrabold ${balanceClass}`}>
                          ₹ {Math.abs(balance).toFixed(2)}
                        </span>
                        <p className="text-xs text-gray-500">
                          {balance > 0 ? 'Customer Owes' : balance < 0 ? 'You Owe' : 'Balance Clear'}
                        </p>
                      </div>
                    </div>
                    
                    {/* Last Transaction & Actions */}
                    <div className="flex justify-between items-center pt-2 border-t border-gray-700">
                      <div className="text-xs text-gray-500">
                        Last: {lastTrans ? `${lastTrans.type.toUpperCase()} on ${formatDate(lastTrans.date)}` : 'None'}
                      </div>
                      <button
                        onClick={() => onEdit(customer)}
                        className="px-3 py-1 bg-blue-600 rounded text-xs font-semibold hover:bg-blue-700 transition"
                      >
                        Add Entry
                      </button>
                    </div>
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