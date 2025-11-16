'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { showtimes, movies, allSeats, getOccupiedSeats } from '@/lib/data';
import { Seat } from '@/lib/types';

export default function BookingPage() {
  const params = useParams();
  const router = useRouter();
  const showtimeId = params.showtimeId as string;
  const showtime = showtimes.find(st => st.id === showtimeId);
  const movie = showtime ? movies.find(m => m.id === showtime.movieId) : null;

  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [occupiedSeats, setOccupiedSeats] = useState<string[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    if (!showtime || !movie) {
      router.push('/');
      return;
    }
    // Load occupied seats
    const occupied = getOccupiedSeats(showtimeId);
    setOccupiedSeats(occupied);
  }, [showtimeId, showtime, movie, router]);

  if (!showtime || !movie) {
    return null;
  }

  const handleSeatClick = (seatId: string) => {
    if (occupiedSeats.includes(seatId)) {
      return; // Can't select occupied seats
    }

    setSelectedSeats(prev => {
      if (prev.includes(seatId)) {
        return prev.filter(id => id !== seatId);
      } else {
        return [...prev, seatId];
      }
    });
  };

  const getSeatStatus = (seatId: string): 'available' | 'occupied' | 'selected' => {
    if (occupiedSeats.includes(seatId)) {
      return 'occupied';
    }
    if (selectedSeats.includes(seatId)) {
      return 'selected';
    }
    return 'available';
  };

  const calculateTotal = () => {
    const basePrice = showtime.price;
    const selectedSeatObjects = allSeats.filter(s => selectedSeats.includes(s.id));
    const seatUpgrades = selectedSeatObjects.reduce((sum, seat) => sum + seat.price, 0);
    return (basePrice + seatUpgrades) * selectedSeats.length;
  };

  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }
    if (!customerName || !customerEmail || !customerPhone) {
      alert('Please fill in all customer details');
      return;
    }

    setIsBooking(true);

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          showtimeId,
          seatIds: selectedSeats,
          customerName,
          customerEmail,
          customerPhone,
        }),
      });

      if (response.ok) {
        const booking = await response.json();
        router.push(`/booking/confirmation/${booking.id}`);
      } else {
        const error = await response.json();
        alert(error.message || 'Booking failed. Please try again.');
      }
    } catch (error) {
      alert('An error occurred. Please try again.');
    } finally {
      setIsBooking(false);
    }
  };

  // Group seats by row
  const seatsByRow = allSeats.reduce((acc, seat) => {
    if (!acc[seat.row]) {
      acc[seat.row] = [];
    }
    acc[seat.row].push(seat);
    return acc;
  }, {} as Record<string, Seat[]>);

  const rows = Object.keys(seatsByRow).sort();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
        <p className="text-gray-300 mb-6">
          {new Date(showtime.date).toLocaleDateString()} at {showtime.time} - {showtime.screen}
        </p>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Seat Selection */}
          <div className="lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Select Your Seats</h2>
              
              {/* Screen */}
              <div className="mb-8 text-center">
                <div className="bg-gray-700 rounded-lg py-4 mb-4">
                  <p className="text-lg font-semibold">SCREEN</p>
                </div>
              </div>

              {/* Seat Map */}
              <div className="space-y-2 mb-6">
                {rows.map((row) => (
                  <div key={row} className="flex items-center justify-center gap-1">
                    <span className="w-8 text-center font-semibold">{row}</span>
                    {seatsByRow[row].map((seat) => {
                      const status = getSeatStatus(seat.id);
                      return (
                        <button
                          key={seat.id}
                          onClick={() => handleSeatClick(seat.id)}
                          disabled={status === 'occupied'}
                          className={`
                            w-10 h-10 rounded transition
                            ${status === 'occupied' 
                              ? 'bg-gray-600 cursor-not-allowed' 
                              : status === 'selected'
                              ? 'bg-red-500 hover:bg-red-600'
                              : 'bg-green-500 hover:bg-green-600'
                            }
                          `}
                          title={`${seat.row}${seat.number} - ${seat.type} ($${showtime.price + seat.price})`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div className="flex gap-6 justify-center text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-green-500 rounded"></div>
                  <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-red-500 rounded"></div>
                  <span>Selected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gray-600 rounded"></div>
                  <span>Occupied</span>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 sticky top-4">
              <h2 className="text-2xl font-bold mb-6">Booking Summary</h2>

              {/* Selected Seats */}
              <div className="mb-6">
                <h3 className="font-semibold mb-2">Selected Seats:</h3>
                {selectedSeats.length === 0 ? (
                  <p className="text-gray-400 text-sm">No seats selected</p>
                ) : (
                  <div className="space-y-1">
                    {selectedSeats.map((seatId) => {
                      const seat = allSeats.find(s => s.id === seatId);
                      return seat ? (
                        <div key={seatId} className="flex justify-between text-sm">
                          <span>{seat.row}{seat.number} ({seat.type})</span>
                          <span>${showtime.price + seat.price}</span>
                        </div>
                      ) : null;
                    })}
                  </div>
                )}
              </div>

              {/* Total */}
              <div className="border-t border-gray-600 pt-4 mb-6">
                <div className="flex justify-between text-xl font-bold">
                  <span>Total:</span>
                  <span>${calculateTotal().toFixed(2)}</span>
                </div>
              </div>

              {/* Customer Details */}
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Name</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-4 py-2 rounded bg-white/20 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full px-4 py-2 rounded bg-white/20 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-4 py-2 rounded bg-white/20 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
                    placeholder="+1 234 567 8900"
                  />
                </div>
              </div>

              {/* Book Button */}
              <button
                onClick={handleBooking}
                disabled={isBooking || selectedSeats.length === 0}
                className="w-full bg-red-500 hover:bg-red-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition"
              >
                {isBooking ? 'Processing...' : 'Confirm Booking'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

