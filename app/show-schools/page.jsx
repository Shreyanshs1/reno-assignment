import Image from 'next/image';

// This function fetches data directly from the database on the server.
async function getSchools() {
  // Use a dynamic import for the database connection
  const { pool } = await import('@/lib/db');
  
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT name, address, city, image FROM schools ORDER BY id DESC');
    connection.release();
    return rows;
  } catch (error) {
    console.error('Failed to fetch schools:', error);
    // In a real app, you'd want better error handling here.
    return []; 
  }
}

export default async function ShowSchoolsPage() {
  const schools = await getSchools();

  return (
    <main className="bg-gray-50 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Schools</h1>
        
        {schools.length === 0 ? (
          <p className="text-center text-gray-500">No schools have been added yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {schools.map((school) => (
              <div key={school.id} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300">
                <div className="relative w-full h-48">
                  <Image
                    src={school.image || '/placeholder.png'} // Use a placeholder if image is missing
                    alt={`Image of ${school.name}`}
                    layout="fill"
                    objectFit="cover"
                    className="transition-opacity duration-300"
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-lg font-semibold text-gray-800 truncate">{school.name}</h2>
                  <p className="text-sm text-gray-600 mt-1 truncate">{school.address}</p>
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