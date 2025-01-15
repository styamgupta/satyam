'use client'
import React, { useEffect, useState } from 'react';

export default function Dashboard() {
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('http://localhost:3000/api/getdata', {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' },
                });
                if (response.ok) {
                    const result = await response.json();
                    console.log('Data received:', result);
                    setData(result);  // Assuming result is an array of objects
                } else {
                    const errorData = await response.json();
                    console.error('Error:', errorData.error);
                    alert(`Error: ${errorData.error}`);
                }
            } catch (error) {
                console.log("Error in frontend:", error);
            }
        };
        fetchData();
    }, []);

    return (
        <>
            <section className="bg-white text-black body-font">
                <div className="container px-5 py-24 mx-auto">
                    <div className="flex flex-col text-center w-full mb-4">
                        <h1 className="sm:text-4xl text-3xl font-medium title-font mb-2 text-gray-400">DATA</h1>
                        <p className="lg:w-2/3 mx-auto leading-relaxed text-base">GET DATA</p>
                    </div>
                    <div className="lg:w-2/3 w-full mx-auto overflow-auto">
                        <table className="table-auto w-full text-left whitespace-no-wrap">
                            <thead>
                                <tr>
                                    <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-400 text-sm bg-gray-100 rounded-tl rounded-bl">NAME</th>
                                    <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-400 text-sm bg-gray-100">TYPE</th>
                                    <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-400 text-sm bg-gray-100">Amount</th>
                                    <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-400 text-sm bg-gray-100">REMARKS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.length > 0 ? data.map((item, index) => (
                                    <tr key={index}>
                                        <td className="px-4 py-3">{item.name}</td>
                                        <td className="px-4 py-3">{item.type}</td>
                                        <td className="px-4 py-3">{item.amount}</td>
                                        <td className="px-4 py-3 text-lg text-gray-400">{item.remarks}</td>
                                       
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="5" className="text-center py-3">No data available</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    
                </div>
            </section>
        </>
    );
}
