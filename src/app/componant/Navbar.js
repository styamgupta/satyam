'use client';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useRouter } from 'next/navigation';
import { ClipLoader } from 'react-spinners'
import Profile from './Profile';

export default function Navbar() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true); // Loading state for authentication status

  // Fetch authentication status from the API
  useEffect(() => {
    const fetchAuthStatus = async () => {
      try {
        const response = await fetch('/api/user/status', {
          method: 'GET',
        });

        const data = await response.json();
        if (response.ok) {
          setIsAuthenticated(data.authenticated); // Update state based on API response
        } else {
          console.error('Failed to fetch authentication status:', data.error);
        }
      } catch (error) {
        console.error('Error fetching authentication status:', error);
      } finally {
        setLoading(false); // Set loading to false after the request completes
      }
    };

    fetchAuthStatus(); // Call the function when the component mounts
  }, []); // Empty dependency array ensures this runs only once on mount

  const handleLogout = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/user/logout', {
        method: 'POST',
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('Logout successful!');
        setIsAuthenticated(false); // Update state to reflect logout
        router.push('/login'); // Redirect to login page
      } else {
        toast.error(data.error || 'Logout failed.');
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <nav className="bg-gradient-to-r from-blue-300 to-indigo-500 p-4 shadow-md">

      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo or Title */}
        <div className="flex mx-2 rounded-lg text-white font-bold text-2xl">
          {/* <Image src="/ma.png" width={30} height={30} alt="Developer working" */}
          {/* className="rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"/> */}
          <Link href="/">Inventory</Link>
        </div>

        {/* Navigation Links */}
        <div className="space-x-4">
          <Link href="/home" className="text-white hover:text-gray-200 transition duration-300">
            Home
          </Link>
          <Link href="/dashboard" className="my-1text-white hover:text-gray-200 transition duration-300">
            Dashboard
          </Link>

            {/* Show loading state only in the login/logout area */}
            {loading ? (
              <ClipLoader color="#ffffff" size={15} />
            ) : isAuthenticated ? (
             
              <Profile />
              
              // <button
              //   onClick={handleLogout}
              //   className="text-white hover:text-gray-200 transition duration-300"
              //   disabled={isLoading}
              //   aria-label="Logout"
              // >
              //   {isLoading ? <ClipLoader color="#ffffff" size={15} /> : 'Logout'}
              // </button>
            ) : (

              <Link href="/login" className="text-white hover:text-gray-200 transition duration-300">
                Login
              </Link>

            )}
          </div>
        </div>
    </nav>
  )
};