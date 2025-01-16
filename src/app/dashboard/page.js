"use client"
import React, { useEffect, useState } from 'react';

export default function Dashboard() {
    const [data, setData] = useState([]); // Data state
    const [loading, setLoading] = useState(false); // Loading state
    const [selectedDate, setSelectedDate] = useState(() => {
        // Initialize today's date
        const today = new Date();
        return today.toISOString().split('T')[0]; // Format as YYYY-MM-DD
    });

    // Fetch data function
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
                console.log('Data received:', result);
                setData(result.data); // Assuming the data is in `result.data`
            } else {
                const errorData = await response.json();
                console.error('Error:', errorData.error);
                alert(`Error: ${errorData.error}`);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }

        setLoading(false);
    };

    // Format time to `YYYY-MM-DD HH:mm:ss`
    const formatTime = (isoString) => {
        const date = new Date(isoString);
        let hours = date.getHours();
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12; // Convert 0 hours to 12 for 12-hour format
        return `${String(hours).padStart(2, '0')}:${minutes} ${ampm}`;
    };
    

    // Fetch data for the initial date (today)
    useEffect(() => {
        fetchData(selectedDate);
    }, [selectedDate]);

    return (
        <>
       <navbar className="w-full p-3 mx-2">
    <div className="p-6">
        <h1 className="text-2xl font-bold">Data Fetch Example</h1>
        <div className="mt-4">
            <input
                type="date"
                className="border text-black rounded p-2"
                value={selectedDate}
                onChange={(e) => {
                    const newDate = e.target.value;
                    setSelectedDate(newDate);
                    fetchData(newDate);
                }}
            />
        </div>
        {loading ? (
            <p>Loading...</p>
        ) : (
            <section className="text-white body-font">
                <div className="container px-3 py-12 mx-auto">
                    <div className="flex flex-col text-center w-full mb-4">
                        <h1 className="sm:text-4xl text-3xl font-medium title-font mb-2 text-gray-400">DATA</h1>
                        <p className="lg:w-2/3 mx-auto leading-relaxed text-base">GET DATA</p>
                    </div>
                    <div className="lg:w-2/3 w-full mx-auto overflow-auto">
                        <table className="table-auto w-full text-left whitespace-no-wrap">
                            <thead>
                                <tr>
                                    <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-400 text-sm bg-gray-100 rounded-tl rounded-bl">
                                        NAME
                                    </th>
                                    <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-400 text-sm bg-gray-100">
                                        TIME
                                    </th>
                                    <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-400 text-sm bg-gray-100">
                                        TYPE
                                    </th>
                                    <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-400 text-sm bg-gray-100">
                                        Amount
                                    </th>
                                    <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-400 text-sm bg-gray-100">
                                        REMARKS
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.length > 0 ? (
                                    data.map((item, index) => (
                                        <tr key={index}>
                                            <td className="px-4 py-3">{item.name}</td>
                                            <td className="px-4 py-3">{formatTime(item.time)}</td>
                                            <td className="px-4 py-3">{item.type}</td>
                                            <td className="px-4 py-3">{item.amount}</td>
                                            <td className="px-4 py-3 text-lg text-gray-400">{item.remarks}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="text-center py-3">No data available</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        )}
    </div>
</navbar>

        </>
    );
}
