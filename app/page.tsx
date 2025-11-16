import Link from 'next/link';
import { movies } from '@/lib/data';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="bg-black/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-3xl font-bold text-white">
              🎬 KK Cinemas
            </Link>
            <nav className="flex gap-6">
              <Link href="/" className="text-white hover:text-red-500 transition">
                Movies
              </Link>
              <Link href="/bookings" className="text-white hover:text-red-500 transition">
                My Bookings
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-6xl font-bold text-white mb-4">
          Welcome to KK Cinemas
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          Experience the magic of cinema in the comfort of our premium theatres
        </p>
      </section>

      {/* Movies Grid */}
      <section className="container mx-auto px-4 pb-16">
        <h2 className="text-4xl font-bold text-white mb-8 text-center">
          Now Showing
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {movies.map((movie) => (
            <Link
              key={movie.id}
              href={`/movies/${movie.id}`}
              className="group bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden shadow-xl hover:scale-105 transition-transform duration-300"
            >
              <div className="relative h-96 overflow-hidden">
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {movie.title}
                  </h3>
                  <div className="flex gap-2 flex-wrap">
                    {movie.genre.map((g) => (
                      <span
                        key={g}
                        className="px-2 py-1 bg-red-500 text-white text-xs rounded"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="text-gray-300 text-sm line-clamp-2 mb-4">
                  {movie.description}
                </p>
                <div className="flex justify-between items-center text-sm text-gray-400">
                  <span>⏱ {movie.duration} min</span>
                  <span>⭐ {movie.rating}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 backdrop-blur-sm border-t border-gray-700 py-8">
        <div className="container mx-auto px-4 text-center text-gray-400">
          <p>&copy; 2024 KK Cinemas. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

