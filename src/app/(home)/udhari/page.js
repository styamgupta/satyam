// app/(home)/udhari/page.js (Updated with View Transactions Modal Support)
'use client';
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux'; // For user check
import { toast } from 'react-toastify'; // Assuming installed for errors
import Head from 'next/head';

// import { fetchCustomers } from '@/lib/api/customers'; // Your API helper
import CustomerList from '@/app/componant/udhari/CustomerList';
import AddTransactionModal from '@/app/componant/udhari/AddTransactionModal';
import AddCustomerForm from '@/app/componant/udhari/AddCustomerForm';

import { fetchUser } from '@/redux/user/userdata';
import { fetchCustomers } from '@/lib/api/customer';
import ViewTransactionsModal from '@/app/componant/udhari/ViewTransactionsModal';

export default function UdhariPage() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);
  const [customers, setCustomers] = useState([]);
  const [activeTab, setActiveTab] = useState('list'); // 'list' or 'add'
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false); // For adding transactions
  const [showTransactionsModal, setShowTransactionsModal] = useState(false); // For viewing transactions
  const [selectedViewCustomer, setSelectedViewCustomer] = useState(null); // For view modal
  // Separate loading: userLoading for initial user fetch, customersLoading for data
  const [userLoading, setUserLoading] = useState(true);
  const [customersLoading, setCustomersLoading] = useState(false);

  useEffect(() => {
    // Always start with user fetch if idle
    if (user.status === 'idle') {
      setUserLoading(true);
      dispatch(fetchUser());
      return;
    }

    // If user status is 'loading', keep userLoading true
    if (user.status === 'loading') {
      return;
    }

    // User fetch complete (succeeded or failed) – always set userLoading false
    setUserLoading(false);

    // Only load customers if authenticated (email exists and status succeeded)
    if (user.email && user.status === 'succeeded') {
      loadCustomers();
    }
    // If not logged in, do nothing – show login message below
  }, [user.status, dispatch]); // Removed user.email from deps to prevent loops on null changes

  const loadCustomers = async () => {
    if (!user.email) return; // Safety: Don't load if no email
    try {
      setCustomersLoading(true);
      const data = await fetchCustomers(user.email);
      setCustomers(data);
    } catch (error) {
      console.error('Error loading customers:', error);
      toast.error(error.message || 'Failed to load customers. Check connection.');
      // Optionally set customers to [] on error: setCustomers([]);
    } finally {
      setCustomersLoading(false);
    }
  };

  const handleAddCustomer = async (newCustomer) => {
    if (!user.email) {
      toast.error('Please log in to add customers.');
      return;
    }
    try {
      const response = await fetch('/api/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newCustomer, createdBy: user.email }),
      });
      if (response.ok) {
        const customer = await response.json();
        setCustomers(prev => [...prev, customer]);
        setActiveTab('list');
        toast.success('Customer added successfully!');
      } else {
        const errorText = await response.text();
        toast.error(`Failed to add customer: ${errorText}`);
      }
    } catch (error) {
      console.error('Error adding customer:', error);
      toast.error('Error adding customer. Try again.');
    }
  };

  const handleAddTransaction = async (transaction) => {
    if (!selectedCustomer) return;
    if (!user.email) {
      toast.error('Please log in to add transactions.');
      return;
    }
    try {
      const response = await fetch(`/api/customers/${selectedCustomer._id}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...transaction, customerId: selectedCustomer._id }),
      });
      if (response.ok) {
        loadCustomers(); // Refresh list
        setShowAddModal(false);
        setSelectedCustomer(null);
        toast.success('Transaction added successfully!');
      } else {
        const errorText = await response.text();
        toast.error(`Failed to add transaction: ${errorText}`);
      }
    } catch (error) {
      console.error('Error adding transaction:', error);
      toast.error('Error adding transaction. Try again.');
    }
  };

  const handleEditCustomer = (customer) => {
    setSelectedCustomer(customer);
    setShowAddModal(true);
  };

  const handleViewTransactions = (customer) => {
    setSelectedViewCustomer(customer);
    setShowTransactionsModal(true);
  };

  const handleCloseViewModal = () => {
    setShowTransactionsModal(false);
    setSelectedViewCustomer(null);
  };
  const handleDeleteCustomer = async (customerId) => {
  try {
    const response = await fetch(`/api/customers?id=${customerId}`, {
      method: 'DELETE',
    });
    
    if (response.ok) {
      loadCustomers(); // Refresh list
      toast.success('Customer deleted successfully!');
    } else {
      const errorText = await response.text();
      toast.error(`Failed to delete: ${errorText}`);
    }
  } catch (error) {
    console.error('Delete error:', error);
    toast.error('Error deleting customer.');
  }
};

  // Show loading only if user is still fetching
  if (userLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  // If not logged in (email null), show login message immediately (no loading)
  if (!user.email) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
        <div className="text-xl">Please log in to access Udhari management.</div>
      </div>
    );
  }

  // If logged in but customers loading, show customers-specific loading
  if (customersLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
        <div className="text-xl">Loading customers...</div>
      </div>
    );
  }

  // Main content – logged in and data loaded
  return (
    <>
      <Head>
        <title>Udhari Management | Add Customers & Track Jama/Udhari</title>
        <meta name="description" content="Simple customer ledger for credits and payments" />
      </Head>
      <div className="min-h-screen bg-gray-950 text-white p-4">
        <div className="max-w-6xl mx-auto mb-6">
          <h1 className="text-3xl font-bold text-center mb-4">Udhari Management</h1>
        </div>

        {/* Tabs */}
        <div className="max-w-6xl mx-auto mb-6">
          <div className="flex flex-wrap justify-center gap-2 bg-gray-800 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('list')}
              className={`px-6 py-2 rounded-md ${activeTab === 'list' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
            >
              Customer List
            </button>
            <button
              onClick={() => setActiveTab('add')}
              className={`px-6 py-2 rounded-md ${activeTab === 'add' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
            >
              Add New Customer
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto">
          {activeTab === 'add' && (
            <AddCustomerForm onSubmit={handleAddCustomer} />
          )}
          {activeTab === 'list' && (
            <CustomerList
              customers={customers}
              onEdit={handleEditCustomer}
              onDelete={handleDeleteCustomer}  // New: Delete handler
              onViewTransactions={handleViewTransactions} // New prop for viewing transactions
              onRefresh={loadCustomers}
            />
          )}
        </div>

        {/* Add Transaction Modal */}
        {showAddModal && selectedCustomer && (
          <AddTransactionModal
            customer={selectedCustomer}
            onSubmit={handleAddTransaction}
            onClose={() => {
              setShowAddModal(false);
              setSelectedCustomer(null);
            }}
          />
        )}
        <div className="container">

          {/* New View Transactions Modal */}
          {showTransactionsModal && selectedViewCustomer && (
            <ViewTransactionsModal
              customer={selectedViewCustomer}
              onClose={handleCloseViewModal}
              onRefresh={loadCustomers} // Add this to refresh after edit/delete
            />
          )}
        </div>
      </div>
    </>
  );
}