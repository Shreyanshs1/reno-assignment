'use client';

import { useState, useEffect } from 'react';
import SchoolImage from './SchoolImage'; // <-- Import the new component

// A simple loading spinner component
const Spinner = () => (
    <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-500"></div>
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
        setError(err.message);
        console.error("Fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchSchools();
  }, []);

  const filteredSchools = allSchools.filter(school =>
    school.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="bg-gray-50 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Our Schools</h1>
            
            <div className="mt-4 max-w-md mx-auto">
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for a school..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900"
                />
            </div>
        </div>
        
        {isLoading ? (
          <Spinner />
        ) : error ? (
            <p className="text-center text-red-500">Error: {error}</p>
        ) : filteredSchools.length === 0 ? (
          <p className="text-center text-gray-500">
            {searchQuery ? 'No schools match your search.' : 'No schools have been added yet.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredSchools.map((school) => (
              <div key={school.id} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300">
                <div className="relative w-full h-48">
                  {/* Use the new SchoolImage component here */}
                  <SchoolImage 
                    src={school.image} 
                    alt={`Image of ${school.name}`}
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-lg font-semibold text-gray-800 truncate" title={school.name}>{school.name}</h2>
                  <p className="text-sm text-gray-600 mt-1 truncate" title={school.address}>{school.address}</p>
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