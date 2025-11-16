'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Booking {
  id: string;
  showtimeId: string;
  movieId: string;
  seats: string[];
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  totalAmount: number;
  bookingDate: string;
  status: string;
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [searchType, setSearchType] = useState<'email' | 'phone'>('email');
  const [searching, setSearching] = useState(false);

  const handleSearch = async () => {
    if (searchType === 'email' && !email) {
      alert('Please enter your email address');
      return;
    }
    if (searchType === 'phone' && !phone) {
      alert('Please enter your mobile number');
      return;
    }

    setSearching(true);
    try {
      const queryParam = searchType === 'email' 
        ? `email=${encodeURIComponent(email)}`
        : `phone=${encodeURIComponent(phone)}`;
      const response = await fetch(`/api/bookings?${queryParam}`);
      if (response.ok) {
        const data = await response.json();
        setBookings(data);
      } else {
        setBookings([]);
      }
    } catch (error) {
      alert('An error occurred. Please try again.');
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <header className="bg-black/50 backdrop-blur-sm border-b border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="text-3xl font-bold text-white">
            🎬 KK Cinemas
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8 text-center">My Bookings</h1>

        <div className="max-w-2xl mx-auto mb-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Search Your Bookings</h2>
            
            {/* Search Type Toggle */}
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => {
                  setSearchType('email');
                  setPhone('');
                }}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  searchType === 'email'
                    ? 'bg-red-500 text-white'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                Email
              </button>
              <button
                onClick={() => {
                  setSearchType('phone');
                  setEmail('');
                }}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  searchType === 'phone'
                    ? 'bg-red-500 text-white'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                Mobile Number
              </button>
            </div>

            <div className="flex gap-4">
              {searchType === 'email' ? (
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-2 rounded bg-white/20 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
                />
              ) : (
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="Enter your mobile number"
                  className="flex-1 px-4 py-2 rounded bg-white/20 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
                />
              )}
              <button
                onClick={handleSearch}
                disabled={searching}
                className="bg-red-500 hover:bg-red-600 disabled:bg-gray-600 text-white font-bold py-2 px-6 rounded transition"
              >
                {searching ? 'Searching...' : 'Search'}
              </button>
            </div>
          </div>
        </div>

        {bookings.length > 0 ? (
          <div className="max-w-4xl mx-auto space-y-4">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">Booking #{booking.id.slice(0, 8)}</h3>
                    <p className="text-gray-400 text-sm">
                      {new Date(booking.bookingDate).toLocaleString()}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      booking.status === 'confirmed'
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-500 text-white'
                    }`}
                  >
                    {booking.status.toUpperCase()}
                  </span>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-400 text-sm">Customer</p>
                    <p className="font-semibold">{booking.customerName}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <p className="font-semibold">{booking.customerEmail}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Phone</p>
                    <p className="font-semibold">{booking.customerPhone}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Seats</p>
                    <p className="font-semibold">{booking.seats.join(', ')}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-gray-400 text-sm">Total Amount</p>
                    <p className="font-semibold text-xl text-red-400">
                      ${booking.totalAmount.toFixed(2)}
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-600">
                  <Link
                    href={`/bookings/edit/${booking.id}`}
                    className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition"
                  >
                    Modify Booking
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (email || phone) && !searching ? (
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-gray-400">
              No bookings found for this {searchType === 'email' ? 'email address' : 'mobile number'}.
            </p>
          </div>
        ) : null}

        <div className="text-center mt-8">
          <Link
            href="/"
            className="text-red-400 hover:text-red-500 transition"
          >
            ← Back to Movies
          </Link>
        </div>
      </div>
    </div>
  );
}

