export interface Movie {
  id: string;
  title: string;
  description: string;
  duration: number; // in minutes
  genre: string[];
  rating: string;
  posterUrl: string;
  releaseDate: string;
}

export interface Showtime {
  id: string;
  movieId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  screen: string;
  price: number;
}

export interface Seat {
  id: string;
  row: string;
  number: number;
  type: 'standard' | 'premium' | 'vip';
  price: number;
}

export interface SeatStatus {
  seatId: string;
  status: 'available' | 'occupied' | 'selected';
}

export interface Booking {
  id: string;
  showtimeId: string;
  movieId: string;
  seats: string[]; // seat IDs
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  totalAmount: number;
  bookingDate: string;
  status: 'confirmed' | 'cancelled';
}

export interface BookingRequest {
  showtimeId: string;
  seatIds: string[];
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}

