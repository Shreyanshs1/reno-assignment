import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">School Management Portal</h1>
        <p className="text-lg text-gray-600 mb-8">Web Development Assignment</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/add-school" className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-colors">
              Add a School
          </Link>
          <Link href="/show-schools" className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors">
              View All Schools
          </Link>
        </div>
      </div>
    </main>
  );
}