# KK Cinemas - Theatre Booking Website

A modern, full-featured theatre booking website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎬 **Movie Listings**: Browse available movies with details, ratings, and genres
- 🎫 **Showtime Selection**: View and select from available showtimes across multiple screens
- 🪑 **Interactive Seat Selection**: Visual seat map with real-time availability
- 💳 **Booking System**: Complete booking flow with customer information
- 📧 **Booking Management**: Search and view bookings by email
- 🎨 **Modern UI**: Beautiful, responsive design with smooth animations

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **Data Storage**: In-memory (easily replaceable with a database)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment

### Quick Deploy to Vercel (Recommended)

The easiest way to deploy is using Vercel:

1. **Install Vercel CLI** (optional):
```bash
npm i -g vercel
```

2. **Deploy**:
```bash
vercel
```

Or use the [Vercel Dashboard](https://vercel.com) to import your Git repository.

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)

## Project Structure

```
├── app/
│   ├── api/              # API routes for bookings
│   ├── booking/          # Booking flow pages
│   ├── movies/           # Movie detail pages
│   ├── bookings/         # Booking management page
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── lib/
│   ├── types.ts          # TypeScript type definitions
│   └── data.ts           # Sample data and data management
└── package.json
```

## Features in Detail

### Movie Selection
- Browse all available movies
- View movie details, ratings, genres, and duration
- Click on any movie to see showtimes

### Showtime Selection
- Select from available dates (next 7 days)
- View showtimes grouped by date
- See screen information and pricing
- Filter by movie

### Seat Selection
- Interactive seat map with visual indicators
- Real-time seat availability
- Different seat types (Standard, Premium, VIP)
- Dynamic pricing based on seat type
- Multiple seat selection

### Booking Process
1. Select movie and showtime
2. Choose seats from the interactive map
3. Enter customer details (name, email, phone)
4. Confirm booking
5. Receive booking confirmation with details

### Booking Management
- Search bookings by email address
- View all bookings for a customer
- See booking status and details

## Customization

### Adding Movies
Edit `lib/data.ts` to add more movies to the `movies` array.

### Modifying Seats
The seat layout can be customized in the `generateSeats()` function in `lib/data.ts`.

### Styling
The design uses Tailwind CSS. Customize colors in `tailwind.config.js` and styles in `app/globals.css`.

## Future Enhancements

- Database integration (PostgreSQL, MongoDB, etc.)
- User authentication and accounts
- Payment gateway integration
- Email notifications
- Admin panel for managing movies and showtimes
- Seat preview with 3D visualization
- Mobile app
- QR code tickets

## License

This project is open source and available for use.

## Support

For issues or questions, please contact the development team.

