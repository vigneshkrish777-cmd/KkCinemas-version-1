'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { movies, showtimes } from '@/lib/data';
import { Showtime } from '@/lib/types';

export default function MoviePage() {
  const params = useParams();
  const router = useRouter();
  const movieId = params.id as string;
  const movie = movies.find(m => m.id === movieId);
  const [selectedDate, setSelectedDate] = useState<string>('');

  useEffect(() => {
    if (!movie) {
      router.push('/');
    }
  }, [movie, router]);

  if (!movie) {
    return null;
  }

  // Get available dates (next 7 days)
  const today = new Date();
  const availableDates: string[] = [];
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    availableDates.push(date.toISOString().split('T')[0]);
  }

  // Filter showtimes for this movie
  const movieShowtimes = showtimes.filter(st => st.movieId === movieId);
  
  // Group showtimes by date
  const showtimesByDate = movieShowtimes.reduce((acc, st) => {
    if (!acc[st.date]) {
      acc[st.date] = [];
    }
    acc[st.date].push(st);
    return acc;
  }, {} as Record<string, Showtime[]>);

  // Format date for display
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (dateStr === today.toISOString().split('T')[0]) {
      return 'Today';
    } else if (dateStr === tomorrow.toISOString().split('T')[0]) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    }
  };

  const handleShowtimeClick = (showtimeId: string) => {
    router.push(`/booking/${showtimeId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="bg-black/50 backdrop-blur-sm border-b border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="text-3xl font-bold text-white">
            🎬 KK Cinemas
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Link
          href="/"
          className="inline-flex items-center text-white hover:text-red-500 mb-6 transition"
        >
          ← Back to Movies
        </Link>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Movie Poster */}
          <div>
            <img
              src={movie.posterUrl}
              alt={movie.title}
              className="w-full rounded-lg shadow-2xl"
            />
          </div>

          {/* Movie Details */}
          <div className="text-white">
            <h1 className="text-5xl font-bold mb-4">{movie.title}</h1>
            <div className="flex gap-2 mb-4 flex-wrap">
              {movie.genre.map((g) => (
                <span
                  key={g}
                  className="px-3 py-1 bg-red-500 text-white rounded-full text-sm"
                >
                  {g}
                </span>
              ))}
            </div>
            <p className="text-gray-300 mb-6 text-lg leading-relaxed">
              {movie.description}
            </p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <span className="text-gray-400">Duration</span>
                <p className="text-xl font-semibold">{movie.duration} minutes</p>
              </div>
              <div>
                <span className="text-gray-400">Rating</span>
                <p className="text-xl font-semibold">{movie.rating}</p>
              </div>
              <div>
                <span className="text-gray-400">Release Date</span>
                <p className="text-xl font-semibold">
                  {new Date(movie.releaseDate).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Showtimes Section */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
          <h2 className="text-3xl font-bold text-white mb-6">Select Showtime</h2>
          
          {/* Date Selector */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {availableDates.map((date) => (
              <button
                key={date}
                onClick={() => setSelectedDate(date)}
                className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition ${
                  selectedDate === date
                    ? 'bg-red-500 text-white'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                {formatDate(date)}
              </button>
            ))}
          </div>

          {/* Showtimes Grid */}
          {selectedDate && showtimesByDate[selectedDate] ? (
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">
                {formatDate(selectedDate)}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {showtimesByDate[selectedDate]
                  .sort((a, b) => a.time.localeCompare(b.time))
                  .map((showtime) => (
                    <button
                      key={showtime.id}
                      onClick={() => handleShowtimeClick(showtime.id)}
                      className="bg-white/20 hover:bg-red-500 text-white p-4 rounded-lg transition text-center"
                    >
                      <div className="text-2xl font-bold">{showtime.time}</div>
                      <div className="text-sm text-gray-300 mt-1">
                        {showtime.screen}
                      </div>
                      <div className="text-sm font-semibold mt-2">
                        ${showtime.price}
                      </div>
                    </button>
                  ))}
              </div>
            </div>
          ) : (
            <p className="text-gray-400 text-center py-8">
              Select a date to view available showtimes
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

