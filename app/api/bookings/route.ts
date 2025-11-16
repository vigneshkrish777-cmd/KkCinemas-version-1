import { NextRequest, NextResponse } from 'next/server';
import { addBooking, getBookingsByShowtime, showtimes, movies, allSeats, updateBooking, getBookingById } from '@/lib/data';
import { BookingRequest } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body: BookingRequest = await request.json();
    const { showtimeId, seatIds, customerName, customerEmail, customerPhone } = body;

    // Validate input
    if (!showtimeId || !seatIds || seatIds.length === 0 || !customerName || !customerEmail || !customerPhone) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if showtime exists
    const showtime = showtimes.find(st => st.id === showtimeId);
    if (!showtime) {
      return NextResponse.json(
        { message: 'Showtime not found' },
        { status: 404 }
      );
    }

    // Check if seats are available
    const occupiedSeats = getBookingsByShowtime(showtimeId).flatMap(b => b.seats);
    const unavailableSeats = seatIds.filter(seatId => occupiedSeats.includes(seatId));
    
    if (unavailableSeats.length > 0) {
      return NextResponse.json(
        { message: `Seats ${unavailableSeats.join(', ')} are no longer available` },
        { status: 409 }
      );
    }

    // Validate seat IDs
    const invalidSeats = seatIds.filter(seatId => !allSeats.find(s => s.id === seatId));
    if (invalidSeats.length > 0) {
      return NextResponse.json(
        { message: `Invalid seat IDs: ${invalidSeats.join(', ')}` },
        { status: 400 }
      );
    }

    // Calculate total amount
    const selectedSeats = allSeats.filter(s => seatIds.includes(s.id));
    const seatUpgrades = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
    const totalAmount = (showtime.price + seatUpgrades) * seatIds.length;

    // Create booking
    const booking = {
      id: `booking-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      showtimeId,
      movieId: showtime.movieId,
      seats: seatIds,
      customerName,
      customerEmail,
      customerPhone,
      totalAmount,
      bookingDate: new Date().toISOString(),
      status: 'confirmed' as const,
    };

    addBooking(booking);

    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    console.error('Booking error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { bookingId, customerName, customerEmail, customerPhone, seatIds } = body;

    if (!bookingId) {
      return NextResponse.json(
        { message: 'Booking ID is required' },
        { status: 400 }
      );
    }

    const existingBooking = getBookingById(bookingId);
    if (!existingBooking) {
      return NextResponse.json(
        { message: 'Booking not found' },
        { status: 404 }
      );
    }

    // If seats are being changed, validate availability
    if (seatIds && Array.isArray(seatIds) && seatIds.length > 0) {
      const showtime = showtimes.find(st => st.id === existingBooking.showtimeId);
      if (!showtime) {
        return NextResponse.json(
          { message: 'Showtime not found' },
          { status: 404 }
        );
      }

      // Get currently occupied seats (excluding this booking's seats)
      const occupiedSeats = getBookingsByShowtime(existingBooking.showtimeId)
        .filter(b => b.id !== bookingId)
        .flatMap(b => b.seats);
      
      const unavailableSeats = seatIds.filter(seatId => occupiedSeats.includes(seatId));
      if (unavailableSeats.length > 0) {
        return NextResponse.json(
          { message: `Seats ${unavailableSeats.join(', ')} are no longer available` },
          { status: 409 }
        );
      }

      // Validate seat IDs
      const invalidSeats = seatIds.filter(seatId => !allSeats.find(s => s.id === seatId));
      if (invalidSeats.length > 0) {
        return NextResponse.json(
          { message: `Invalid seat IDs: ${invalidSeats.join(', ')}` },
          { status: 400 }
        );
      }

      // Recalculate total amount if seats changed
      const selectedSeats = allSeats.filter(s => seatIds.includes(s.id));
      const seatUpgrades = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
      const totalAmount = (showtime.price + seatUpgrades) * seatIds.length;

      const updatedBooking = updateBooking(bookingId, {
        seats: seatIds,
        totalAmount,
        customerName: customerName || existingBooking.customerName,
        customerEmail: customerEmail || existingBooking.customerEmail,
        customerPhone: customerPhone || existingBooking.customerPhone,
      });

      return NextResponse.json(updatedBooking);
    }

    // Update only customer details
    const updatedBooking = updateBooking(bookingId, {
      customerName: customerName || existingBooking.customerName,
      customerEmail: customerEmail || existingBooking.customerEmail,
      customerPhone: customerPhone || existingBooking.customerPhone,
    });

    return NextResponse.json(updatedBooking);
  } catch (error) {
    console.error('Update booking error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const email = searchParams.get('email');
  const phone = searchParams.get('phone');

  if (email) {
    // Get bookings by email
    const { bookings } = await import('@/lib/data');
    const userBookings = bookings.filter(b => b.customerEmail === email);
    return NextResponse.json(userBookings);
  }

  if (phone) {
    // Get bookings by phone
    const { getBookingsByPhone } = await import('@/lib/data');
    const userBookings = getBookingsByPhone(phone);
    return NextResponse.json(userBookings);
  }

  return NextResponse.json(
    { message: 'Email or phone parameter is required' },
    { status: 400 }
  );
}

