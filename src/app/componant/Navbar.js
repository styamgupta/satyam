'use client';
import { useState, useRef, useEffect } from 'react'; // Added useRef and useEffect
import Link from 'next/link';
import Profile from './Profile';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null); // 1. Reference the nav container

  // 2. Effect to handle clicks outside the navigation container
  useEffect(() => {
    function handleClickOutside(event) {
      // Check if the click is outside the referenced element AND the menu is open
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [navRef]); // Dependencies

  return (
    // 3. Apply the ref to the main nav element
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-[9999] bg-gray-900 backdrop-blur-sm bg-opacity-90 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand and mobile menu button */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center">
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
                  Inv
                </span>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:block ml-10">
              <div className="flex space-x-8">
                <Link
                  href="/home"
                  className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:bg-gray-700"
                >
                  Home
                </Link>
                <Link
                  href="/dashboard"
                  className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:bg-gray-700"
                >
                  Dashboard
                </Link>
                <Link
                  href="/udhari"
                  className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:bg-gray-700"
                >
                  Udhari
                </Link>
              </div>
            </div>
          </div>

          {/* Profile and mobile menu button */}
          <div className="flex items-center">
            <div className="hidden md:block">
              <Profile />
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <Profile mobile={true} />
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none ml-2"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {/* Icon when menu is closed */}
                <svg
                  className={`${isOpen ? 'hidden' : 'block'} h-6 w-6`}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                {/* Icon when menu is open */}
                <svg
                  className={`${isOpen ? 'block' : 'hidden'} h-6 w-6`}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden ${isOpen ? 'block' : 'hidden'} fixed top-16 left-0 right-0 z-[9998] bg-gray-900 bg-opacity-95 backdrop-blur-sm`}>
        <div className="px-2 pt-2 pb-3 space-y-1">
          <Link
            href="/home"
            className="text-gray-300 hover:text-white hover:bg-gray-700 block px-3 py-2 rounded-md text-base font-medium"
            onClick={() => setIsOpen(false)} // Closes on link click
          >
            Home
          </Link>
          <Link
            href="/dashboard"
            className="text-gray-300 hover:text-white hover:bg-gray-700 block px-3 py-2 rounded-md text-base font-medium"
            onClick={() => setIsOpen(false)} // Closes on link click
          >
            Dashboard
          </Link>
          <Link
            href="/udhari"
            className="text-gray-300 hover:text-white hover:bg-gray-700 block px-3 py-2 rounded-md text-base font-medium"
            onClick={() => setIsOpen(false)} // Added close on link click
          >
            Udhari
          </Link>

        </div>
      </div>
    </nav >
  );
}