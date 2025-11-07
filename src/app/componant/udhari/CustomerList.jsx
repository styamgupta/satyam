// components/udhari/CustomerList.js (Updated with View Transactions Button)
import { useState } from 'react';

export default function CustomerList({ customers, onEdit, onViewTransactions, onRefresh }) {
  const [search, setSearch] = useState('');

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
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

  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden shadow-xl">
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Customers ({filteredCustomers.length})</h2>
          <button
            onClick={onRefresh}
            className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
          >
            Refresh
          </button>
        </div>
        <input
          type="text"
          placeholder="Search by name or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 mb-4 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {filteredCustomers.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No customers found. Add one to start!</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="bg-gray-800">
                  <th className="px-4 py-2 text-left">Name</th>
                  <th className="px-4 py-2 text-left">Phone</th>
                  <th className="px-4 py-2 text-left">Balance (₹)</th>
                  <th className="px-4 py-2 text-left">Last Transaction</th>
                  <th className="px-4 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer) => {
                  const balance = calculateBalance(customer.transactions);
                  const lastTrans = customer.transactions[customer.transactions.length - 1];
                  return (
                    <tr key={customer._id} className="border-t border-gray-700 hover:bg-gray-800">
                      <td className="px-4 py-2 font-medium">{customer.name}</td>
                      <td className="px-4 py-2">{customer.phone}</td>
                      <td className={`px-4 py-2 ${balance > 0 ? 'text-red-400' : 'text-green-400'}`}>
                        {balance > 0 ? `Due: ${balance}` : `Paid: ${Math.abs(balance)}`}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-400">
                        {lastTrans ? `${lastTrans.type} - ${new Date(lastTrans.date).toLocaleDateString()}` : 'None'}
                      </td>
                      <td className="px-4 py-2">
                        <div className="flex gap-2 flex-wrap">
                          <button
                            onClick={() => onViewTransactions(customer)} // New button for viewing transactions
                            className="px-3 py-1 bg-green-600 rounded text-sm hover:bg-green-700"
                          >
                            View Transactions
                          </button>
                          <button
                            onClick={() => onEdit(customer)}
                            className="px-3 py-1 bg-blue-600 rounded text-sm hover:bg-blue-700"
                          >
                            Add Entry
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}