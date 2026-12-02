'use client';
import Link from 'next/link';
import { FiFileText, FiMonitor } from 'react-icons/fi';
import { useEPaper } from './EPaperProvider';

export default function Navbar() {
  const { isEPaper, toggleEPaper } = useEPaper();

  return (
    <nav className="fixed top-0 left-0 right-0 z-[9999] bg-gray-900 backdrop-blur-sm bg-opacity-90 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
                Satyam.
              </span>
            </Link>
          </div>

          {/* Navigation Link to /project & E-Paper Mode Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/project"
              className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:bg-gray-700 whitespace-nowrap"
            >
              Projects
            </Link>
            <button
              type="button"
              onClick={toggleEPaper}
              aria-pressed={isEPaper}
              title={
                isEPaper
                  ? 'Switch back to standard display'
                  : 'Switch to Electronic E-Paper PDF Reader display'
              }
              className={`epaper-toggle-btn inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium border transition-colors whitespace-nowrap shrink-0 ${
                isEPaper
                  ? 'bg-[#1a1a1a] text-[#f5f4ef] border-[#1a1a1a]'
                  : 'bg-gray-800/80 text-gray-200 border-gray-600 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {isEPaper ? (
                <>
                  <FiMonitor className="text-base" />
                  <span>Standard View</span>
                </>
              ) : (
                <>
                  <FiFileText className="text-base" />
                  <span>E-Paper Mode</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
