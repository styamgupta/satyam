'use client'
import React, { useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Import CSS for toasts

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
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const result = await response.json();
        console.log('Data received:', result.data); // Log the actual data
        setData(result.data);
         if (result.data.length === 0) {
            toast.info("No data found for this date.");
        }
      } else {
        const errorData = await response.json();
        console.error('Error:', errorData.error);
        toast.error(`Error: ${errorData.error}`);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('An error occurred while fetching data.');
    } finally {
      setLoading(false); // Use finally to ensure loading is always set to false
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
      <nav className="w-full p-3 mx-2">
        <div className="p-6 bg-white text-black">
          <h1 className="text-2xl font-bold">Data Fetch By Date</h1>
          <div className="mt-4">
            <input
              type="date"
              className="border text-black rounded p-2"
              value={selectedDate}
              onChange={(e) => {
                const newDate = e.target.value;
                setSelectedDate(newDate);
              }}
            />
          </div>
          {loading ? (
            <p>Loading...</p>
          ) : (
            <section className="body-font bg-white text-black">
              <div className="container px-3 py-12 mx-auto">
                <div className="lg:w-2/3 w-full mx-auto overflow-auto">
                  <table className="table-auto w-full text-left whitespace-no-wrap border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-400 text-sm bg-gray-100 rounded-tl rounded-bl border">NAME</th>
                        <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-400 text-sm bg-gray-100 border">TIME</th>
                        <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-400 text-sm bg-gray-100 border">TYPE</th>
                        <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-400 text-sm bg-gray-100 border">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.length > 0 ? (
                        data.map((item, index) => (
                          <tr key={index} className="border-b">
                            <td className="px-4 py-3 border">{item.name}</td>
                            <td className="px-4 py-3 border">{formatTime(item.time)}</td>
                            <td className="px-4 py-3 border">{item.type}</td>
                            <td className="px-4 py-3 border">{item.amount}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="text-center py-3 border">No data available</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                  {calculateSubtotal('In') + calculateSubtotal('Out') > 0 && (
                    <div className="mt-4 flex justify-between">
                      <div className="font-semibold text-gray-600">
                        <p>Subtotal for In: {calculateSubtotal('In')}</p>
                        <p>Subtotal for Out: {calculateSubtotal('Out')}</p>
                      </div>
                      <div className="font-semibold text-gray-600">
                        <p>Total(+): {calculateSubtotal('In') + calculateSubtotal('Out')}</p>
                        <p>Total(-): {calculateSubtotal('In') - calculateSubtotal('Out')}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}
        </div>
      </nav>
      <ToastContainer />
    </>
  );
};