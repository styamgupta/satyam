import Link from 'next/link';

import 'react-toastify/dist/ReactToastify.css';
import Profile from './Profile';

export default function Navbar() {
  
  return (
    <nav className="bg-gradient-to-r from-blue-300 to-indigo-500 p-4 shadow-md">

      <div className="left max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo or Title */}
        <div className="flex mx-2 rounded-lg text-white font-bold text-2xl">
          {/* <Image src="/ma.png" width={30} height={30} alt="Developer working" */}
          {/* className="rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"/> */}
          <Link href="/">Inventory</Link>
        </div>

        {/* Navigation Links */}
        <div className="right flex justify-evenly space-x-4">
          <Link href="/home" className="text-white hover:text-gray-200 transition duration-300">
            Home
          </Link>
          <Link href="/dashboard" className="my-1text-white hover:text-gray-200 transition duration-300">
            Dashboard
          </Link>
          <Profile/>         
          </div>
        </div>
    </nav>
  )
};