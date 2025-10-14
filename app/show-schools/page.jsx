'use client';

import { useState, useEffect } from 'react';
import SchoolImage from './SchoolImage';

// Loading spinner component
const Spinner = () => (
  <div className="flex justify-center items-center h-64">
    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-500"></div>
  </div>
);

export default function ShowSchoolsPage() {
  const [allSchools, setAllSchools] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('/api/schools');
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await response.json();
        setAllSchools(data);
        setError(null);
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSchools();
  }, []);

  const filteredSchools = allSchools.filter((school) =>
    school.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="relative min-h-screen bg-gradient-to-br from-indigo-100 via-blue-50 to-gray-50 font-[Quicksand] text-gray-800 p-6 overflow-hidden">
      {/* Soft floating orbs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-300/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-300/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-indigo-600 drop-shadow-sm">
            Our Schools
          </h1>
          <div className="mt-6 max-w-md mx-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for a school..."
              className="w-full px-5 py-3 rounded-full border border-indigo-100 bg-white/70 shadow-sm backdrop-blur-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 transition-all duration-200"
            />
          </div>
        </div>

        {isLoading ? (
          <Spinner />
        ) : error ? (
          <p className="text-center text-red-600 text-lg font-medium">
            Error: {error}
          </p>
        ) : filteredSchools.length === 0 ? (
          <p className="text-center text-gray-600 text-lg">
            {searchQuery
              ? 'No schools match your search.'
              : 'No schools have been added yet.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredSchools.map((school) => (
              <div
                key={school.id}
                className="group relative bg-white/40 border border-indigo-200/30 rounded-2xl shadow-[0_8px_32px_rgba(44,62,80,0.12)] backdrop-blur-lg overflow-hidden transform transition-all duration-300 hover:scale-[1.03] hover:shadow-indigo-200/40"
              >
                <div className="relative w-full h-48 overflow-hidden">
                  <SchoolImage
                    src={school.image}
                    alt={`Image of ${school.name}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className="p-5 text-center">
                  <h2
                    className="text-lg font-semibold text-indigo-700 truncate"
                    title={school.name}
                  >
                    {school.name}
                  </h2>
                  <p
                    className="text-sm text-gray-600 mt-1 truncate"
                    title={school.address}
                  >
                    {school.address}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{school.city}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
