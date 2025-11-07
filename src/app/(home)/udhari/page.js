// app/(home)/udhari/page.js (Full Updated Page with Missing Import + JS Syntax)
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


export default function UdhariPage() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);
  const [customers, setCustomers] = useState([]);
  const [activeTab, setActiveTab] = useState('list'); // 'list' or 'add'
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user.status === 'idle' || user.status === 'loading') {
      dispatch(fetchUser());
      return;
    }
    if (user.email) {
      loadCustomers();
    }
  }, [user.status, user.email, dispatch]);

  const loadCustomers = async () => {
    try {
      setLoading(true);
      const data = await fetchCustomers(user.email);
      setCustomers(data);
    } catch (error) {
      console.error('Error loading customers:', error);
      toast.error(error.message || 'Failed to load customers. Check connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCustomer = async (newCustomer) => {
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
    try {
      const response = await fetch(`/api/customers/${selectedCustomer._id}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...transaction, customerId: selectedCustomer._id }),
      });
      if (response.ok) {
        loadCustomers(); // Refresh list
        setShowModal(false);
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
    setShowModal(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!user.email) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
        <div className="text-xl">Please log in to access Udhari management.</div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Udhari Management | Add Customers & Track Jama/Udhari</title>
        <meta name="description" content="Simple customer ledger for credits and payments" />
      </Head>
      <div className="min-h-screen bg-gray-950 text-white p-4">
        <div className="max-w-6xl mx-auto mb-6">
          <h1 className="text-3xl font-bold text-center mb-4">Udhari Management</h1>
          <p className="text-center text-gray-400">Add customers, track udhari (credit) and jama (payments).</p>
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
              onRefresh={loadCustomers}
            />
          )}
        </div>

        {showModal && selectedCustomer && (
          <AddTransactionModal
            customer={selectedCustomer}
            onSubmit={handleAddTransaction}
            onClose={() => {
              setShowModal(false);
              setSelectedCustomer(null);
            }}
          />
        )}
      </div>
    </>
  );
}