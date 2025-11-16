import { Movie, Showtime, Seat, Booking } from './types';

// Sample movies data
export const movies: Movie[] = [
  {
    id: '1',
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    duration: 152,
    genre: ['Action', 'Crime', 'Drama'],
    rating: 'PG-13',
    posterUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400',
    releaseDate: '2008-07-18',
  },
  {
    id: '2',
    title: 'Inception',
    description: 'A skilled thief is given a chance at redemption if he can pull off an impossible heist: planting an idea in someone\'s mind through dream-sharing technology.',
    duration: 148,
    genre: ['Action', 'Sci-Fi', 'Thriller'],
    rating: 'PG-13',
    posterUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400',
    releaseDate: '2010-07-16',
  },
  {
    id: '3',
    title: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    duration: 169,
    genre: ['Adventure', 'Drama', 'Sci-Fi'],
    rating: 'PG-13',
    posterUrl: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=400',
    releaseDate: '2014-11-07',
  },
];

// Generate showtimes for the next 7 days
const generateShowtimes = (): Showtime[] => {
  const showtimes: Showtime[] = [];
  const screens = ['Screen 1', 'Screen 2', 'Screen 3'];
  const times = ['10:00', '13:30', '17:00', '20:30'];
  const basePrice = 12;

  const today = new Date();
  for (let day = 0; day < 7; day++) {
    const date = new Date(today);
    date.setDate(today.getDate() + day);
    const dateStr = date.toISOString().split('T')[0];

    movies.forEach((movie, movieIndex) => {
      screens.forEach((screen, screenIndex) => {
        times.forEach((time, timeIndex) => {
          showtimes.push({
            id: `st-${dateStr}-${screenIndex}-${timeIndex}-${movieIndex}`,
            movieId: movie.id,
            date: dateStr,
            time,
            screen,
            price: basePrice + (screenIndex * 3) + (timeIndex * 2),
          });
        });
      });
    });
  }

  return showtimes;
};

export const showtimes = generateShowtimes();

// Generate seats for a theatre
export const generateSeats = (): Seat[] => {
  const seats: Seat[] = [];
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const seatsPerRow = 12;

  rows.forEach((row, rowIndex) => {
    for (let num = 1; num <= seatsPerRow; num++) {
      let type: 'standard' | 'premium' | 'vip' = 'standard';
      let price = 0;

      if (rowIndex < 3) {
        type = 'vip';
        price = 5;
      } else if (rowIndex < 6) {
        type = 'premium';
        price = 3;
      }

      seats.push({
        id: `${row}-${num}`,
        row,
        number: num,
        type,
        price,
      });
    }
  });

  return seats;
};

export const allSeats = generateSeats();

// In-memory storage for bookings (in production, use a database)
export let bookings: Booking[] = [];

export const addBooking = (booking: Booking) => {
  bookings.push(booking);
  return booking;
};

export const getBookingsByShowtime = (showtimeId: string): Booking[] => {
  return bookings.filter(b => b.showtimeId === showtimeId && b.status === 'confirmed');
};

export const getOccupiedSeats = (showtimeId: string): string[] => {
  const relevantBookings = getBookingsByShowtime(showtimeId);
  return relevantBookings.flatMap(b => b.seats);
};

export const getBookingById = (bookingId: string): Booking | undefined => {
  return bookings.find(b => b.id === bookingId);
};

export const updateBooking = (bookingId: string, updates: Partial<Booking>): Booking | null => {
  const bookingIndex = bookings.findIndex(b => b.id === bookingId);
  if (bookingIndex === -1) {
    return null;
  }
  
  bookings[bookingIndex] = { ...bookings[bookingIndex], ...updates };
  return bookings[bookingIndex];
};

export const getBookingsByPhone = (phone: string): Booking[] => {
  return bookings.filter(b => b.customerPhone === phone);
};

