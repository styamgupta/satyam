'use client'
import React, { useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Head from 'next/head';

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });

  const fetchData = async (date) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/getdata${date ? `?date=${date}` : ''}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.ok) {
        const result = await response.json();
        setData(result.data);
        if (result.data.length === 0) {
          toast.info("No data found for this date.");
        }
      } else {
        const errorData = await response.json();
        toast.error(`Error: ${errorData.error}`);
      }
    } catch (error) {
      toast.error('An error occurred while fetching data.');
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (isoString) => {
    const date = new Date(isoString);
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${String(hours).padStart(2, '0')}:${minutes} ${ampm}`;
  };

  useEffect(() => {
    fetchData(selectedDate);
  }, [selectedDate]);

  const calculateSubtotal = (type) => {
    return data.filter(item => item.type === type).reduce((acc, item) => acc + item.amount, 0);
  };

  return (
    <>
      <Head>
        <title>Dashboard - Data Fetch by Date</title>
        <meta name="description" content="View and manage data for specific dates. See deposits and withdrawals on the dashboard with real-time calculations." />
        <meta name="keywords" content="dashboard, data, deposits, withdrawals, balance, financial data, date selection" />
        <meta name="author" content="Satyam" />
        <meta property="og:title" content="Dashboard - Data Fetch by Date" />
        <meta property="og:description" content="Check detailed records of deposits and withdrawals by date on this financial dashboard." />
        <meta property="og:url" content="https://inventory-amber-iota.vercel.app/dashboard" /> {/* Your actual URL */}
      </Head>
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-6">
          {/* Header */}
          <h1 className="text-2xl font-bold text-black mb-4">Dashboard - Data Fetch by Date</h1>

          {/* Date Picker */}
          <div className="mb-4">
            <label className="text-black font-semibold">Select Date:</label>
            <input
              type="date"
              className="border rounded p-2 ml-2 text-black"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          {/* Loading Spinner */}
          {loading ? (
            <div className="text-center py-6">
              <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"></div>
              <p className="mt-2 text-black">Loading...</p>
            </div>
          ) : (
            <div>
              {/* Data Table */}
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white shadow-md rounded-lg">
                  <thead className="bg-blue-500 text-black">
                    <tr>
                      <th className="px-4 py-3 text-left">Name</th>
                      <th className="px-4 py-3 text-left">Time</th>
                      <th className="px-4 py-3 text-left">Type</th>
                      <th className="px-4 py-3 text-left">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.length > 0 ? (
                      data.map((item, index) => (
                        <tr key={index} className="border-b odd:bg-gray-100 text-black">
                          <td className="px-4 py-3">{item.name}</td>
                          <td className="px-4 py-3">{formatTime(item.time)}</td>
                          <td className={`px-4 py-3 font-semibold ${item.type === "In" ? "text-green-600" : "text-red-600"}`}>
                            {item.type}
                          </td>
                          <td className={ `px-4 py-3 ${item.type === "In" ? "text-green-600" : "text-red-600"}`}>{item.amount}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="text-center py-3 text-black">No data available</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Summary Section */}
              {calculateSubtotal('In') + calculateSubtotal('Out') > 0 && (
                <div className="mt-6 p-4 bg-gray-50 border rounded-lg shadow-sm">
                  <h2 className="text-lg font-semibold text-black mb-2">Summary</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-green-100 rounded-lg">
                      <p className="text-green-700 font-bold">Total Deposited (In):</p>
                      <p className="text-2xl font-semibold text-green-800">₹{calculateSubtotal('In')}</p>
                    </div>
                    <div className="p-4 bg-red-100 rounded-lg">
                      <p className="text-red-700 font-bold">Total Withdrawn (Out):</p>
                      <p className="text-2xl font-semibold text-red-800">₹{calculateSubtotal('Out')}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-between">
                    <p className="text-black font-semibold">Net Balance:</p>
                    <p className={`text-2xl font-bold ${calculateSubtotal('In') - calculateSubtotal('Out') >= 0 ? "text-green-600" : "text-red-600"}`}>
                      ₹{calculateSubtotal('In') - calculateSubtotal('Out')}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <ToastContainer />
    </>
  );
}
