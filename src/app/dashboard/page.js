'use client'
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useSelector, useDispatch } from "react-redux";
import { fetchUser } from '../../redux/user/userdata';

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);

  useEffect(() => {
    if (user.status === "idle") {
      dispatch(fetchUser());
    }
  }, [dispatch, user.status]);

  useEffect(() => {
    if (user.email) {
      fetchData();
    }
  }, [user.email]);

  const fetchData = async () => {
    setLoading(true);
    if (!user.email) {
      toast.error("Please log in.");
      setLoading(false);
      return;
    }
    try {
      const response = await fetch('/api/getdata', {
        method: 'POST', // GET ki jagah POST use kar rahe hain kyunki body bhejna hai
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: user.email }),
      });

      if (response.ok) {
        const result = await response.json();
        setData(result.data || []);
        if (result.data.length === 0) {
          toast.info("No data found.");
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

  const calculateSubtotal = (type) => {
    return data.reduce((acc, item) => item.type === type ? acc + item.amount : acc, 0);
  };

  return (
    <div className="min-h-screen bg-gray-950 p-6">
      <div className="max-w-4xl mx-auto bg-balck shadow-lg rounded-lg p-6">
        <h1 className="text-2xl font-bold text-white mb-4">Dashboard</h1>

        {loading ? (
          <div className="text-center py-6">
            <div className="animate-spin h-8 w-8 border-4 border-blue-200 border-t-transparent rounded-full mx-auto"></div>
            <p className="mt-2 text-black">Loading...</p>
          </div>
        ) : (
          <div>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white shadow-md rounded-lg">
                <thead className="bg-blue-100 text-black">
                  <tr>
                    <th className="px-4 py-3 text-left">Time</th>
                    <th className="px-4 py-3 text-left">Type</th>
                    <th className="px-4 py-3 text-left">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length > 0 ? (
                    data.map((item, index) => (
                      <tr key={index} className="border-b odd:bg-gray-100 text-black">
                        <td className="px-4 py-3">{formatTime(item.time)}</td>
                        <td className={`px-4 py-3 font-semibold ${item.type === "In" ? "text-green-600" : "text-red-600"}`}>
                          {item.type}
                        </td>
                        <td className={`px-4 py-3 ${item.type === "In" ? "text-green-600" : "text-red-600"}`}>
                          ₹{item.amount}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="text-center py-3 text-black">No data available</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {data.length > 0 && (
              <div className="mt-6 p-4 bg-gray-50 border rounded-lg">
                <h2 className="text-lg font-semibold text-black mb-2">Summary</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-green-100 rounded-lg">
                    <p className="text-green-700 font-bold">Total In:</p>
                    <p className="text-2xl font-semibold text-green-800">₹{calculateSubtotal('In')}</p>
                  </div>
                  <div className="p-4 bg-red-100 rounded-lg">
                    <p className="text-red-700 font-bold">Total Out:</p>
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
  );
}