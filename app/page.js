'use client';

import Link from 'next/link';
import { useState } from 'react';

// A simple SVG spinner component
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
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">School Management Portal</h1>
        <p className="text-lg text-gray-600 mb-8">Web Development Assignment</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          
          {/* Add School Button */}
          <Link 
            href="/add-school"
            onClick={() => handleClick('/add-school')}
            className="inline-flex items-center justify-center px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-colors disabled:bg-indigo-400 disabled:cursor-not-allowed"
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
            className="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors disabled:bg-green-400 disabled:cursor-not-allowed"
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