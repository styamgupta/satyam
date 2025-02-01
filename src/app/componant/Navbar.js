import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-300 to-indigo-500 p-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo or Title */}
        <div className="text-white font-bold text-2xl">
          <Link href="/">Inventory</Link>
        </div>

        {/* Navigation Links */}
        <div className="space-x-4">
          <Link
            href="/home"
            className="text-white hover:text-gray-200 transition duration-300"
          >
            Home
          </Link>
          <Link
            href="/dashboard"
            className="text-white hover:text-gray-200 transition duration-300"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
}
