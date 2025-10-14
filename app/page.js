'use client';

import Link from 'next/link';
import { useState } from 'react';

// Spinner component
const Spinner = () => (
  <svg
    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    ></circle>
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    ></path>
  </svg>
);

export default function HomePage() {
  const [loadingHref, setLoadingHref] = useState('');

  const handleClick = (href) => {
    setLoadingHref(href);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 bg-gradient-to-br from-indigo-100 via-blue-50 to-gray-50 font-[Quicksand] text-gray-800 relative overflow-hidden">
      
      {/* Soft gradient orb */}
      <div className="absolute top-0 left-0 w-60 h-60 bg-indigo-300/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-blue-300/30 rounded-full blur-3xl"></div>

      {/* Glassmorphism container */}
      <div className="relative z-10 w-full max-w-lg p-10 rounded-2xl bg-white/40 border border-indigo-200/30 shadow-[0_8px_32px_rgba(44,62,80,0.12)] backdrop-blur-lg">
        <h1 className="text-4xl font-extrabold text-indigo-600 text-center mb-3 tracking-wide drop-shadow-sm">
          School Management Portal
        </h1>
        <p className="text-center text-gray-600 mb-10 text-lg">
          Web Development Assignment
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          
          {/* Add School Button */}
          <Link
            href="/add-school"
            onClick={() => handleClick('/add-school')}
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600 shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            aria-disabled={!!loadingHref}
          >
            {loadingHref === '/add-school' ? (
              <>
                <Spinner />
                Loading...
              </>
            ) : (
              'Add a School'
            )}
          </Link>

          {/* View Schools Button */}
          <Link
            href="/show-schools"
            onClick={() => handleClick('/show-schools')}
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            aria-disabled={!!loadingHref}
          >
            {loadingHref === '/show-schools' ? (
              <>
                <Spinner />
                Loading...
              </>
            ) : (
              'View All Schools'
            )}
          </Link>
        </div>
      </div>
    </main>
  );
}
