# YeabCine - Cinema Booking Website

A full-featured cinema booking website built with Node.js, Express, Bootstrap, and EJS templating.

## Features

### Public Features
- **Homepage**: Welcome section with about us and services
- **Movie Schedule**: View all current movies with showtimes
- **Booking System**: Select seats and book tickets
- **Payment Integration**: Secure payment processing with Chapa
- **Responsive Design**: Mobile-friendly Bootstrap interface

### Admin Features
- **Admin Dashboard**: Overview of bookings and statistics
- **Movie Management**: Add, edit, and delete movies
- **Schedule Management**: Create and manage movie showtimes
- **Booking Analytics**: View top movies and booking statistics

## Tech Stack

- **Backend**: Node.js with Express
- **Frontend**: Bootstrap 5, EJS templating
- **Database**: JSON file storage (easily replaceable with MongoDB)
- **Payment**: Chapa API integration
- **Authentication**: Session-based admin login

## Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd yeabcine
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Configure Chapa API**
   - Sign up at [Chapa.co](https://chapa.co)
   - Get your secret key
   - Update `config/chapa.js` with your credentials

4. **Create data directories**
   \`\`\`bash
   mkdir data
   mkdir public/images
   \`\`\`

5. **Start the application**
   \`\`\`bash
   npm start
   \`\`\`

   For development with auto-restart:
   \`\`\`bash
   npm run dev
   \`\`\`

6. **Access the application**
   - Public site: http://localhost:3000
   - Admin panel: http://localhost:3000/admin/login
   - Admin credentials: `admin` / `yeabcine123`

## Project Structure

\`\`\`
yeabcine/
├── server.js                 # Main application file
├── package.json              # Dependencies and scripts
├── routes/                   # Express routes
│   ├── admin.js             # Admin panel routes
│   ├── booking.js           # Booking system routes
│   ├── schedule.js          # Schedule page routes
│   └── api.js               # API endpoints
├── controllers/              # Business logic
│   ├── adminController.js   # Admin functionality
│   ├── bookingController.js # Booking processing
│   └── movieController.js   # Movie operations
├── models/                   # Data models
│   ├── Movie.js             # Movie data operations
│   ├── Schedule.js          # Schedule data operations
│   └── Booking.js           # Booking data operations
├── views/                    # EJS templates
│   ├── partials/            # Reusable components
│   ├── admin/               # Admin panel views
│   ├── index.ejs            # Homepage
│   ├── schedule.ejs         # Movie schedule
│   └── book.ejs             # Booking page
├── public/                   # Static assets
│   ├── css/                 # Stylesheets
│   ├── js/                  # Client-side JavaScript
│   └── images/              # Image assets
├── config/                   # Configuration files
│   └── chapa.js             # Payment integration
└── data/                     # JSON data storage
    ├── movies.json          # Movie data
    ├── schedules.json       # Schedule data
    └── bookings.json        # Booking data
\`\`\`

## API Endpoints

### Public Routes
- `GET /` - Homepage
- `GET /schedule` - Movie schedule page
- `GET /book/:movieId/:scheduleId` - Booking page
- `POST /book/process` - Process booking and payment

### Admin Routes
- `GET /admin/login` - Admin login page
- `GET /admin/dashboard` - Admin dashboard
- `GET /admin/movies` - Movie management
- `GET /admin/schedules` - Schedule management

### API Routes
- `GET /api/movies` - Get all movies
- `GET /api/schedules/:movieId` - Get schedules for a movie
- `GET /api/bookings/stats` - Get booking statistics

## Configuration

### Environment Variables
Create a `.env` file for production:
\`\`\`
NODE_ENV=production
PORT=3000
CHAPA_SECRET_KEY=your_chapa_secret_key
SESSION_SECRET=your_session_secret
\`\`\`

### Database Configuration
The application uses JSON files by default. To use MongoDB:

1. Install mongoose (already included)
2. Update the connection string in `server.js`
3. Modify models to use Mongoose schemas

### Payment Configuration
Update `config/chapa.js` with your Chapa credentials:
\`\`\`javascript
const CHAPA_SECRET_KEY = 'your_actual_secret_key';
\`\`\`

## Usage

### Adding Movies
1. Login to admin panel
2. Go to Movie Management
3. Click "Add New Movie"
4. Fill in movie details and save

### Creating Schedules
1. Go to Schedule Management
2. Click "Add New Schedule"
3. Select movie, date, time, and hall
4. Save the schedule

### Processing Bookings
1. Customers select movie and showtime
2. Fill booking form with details
3. Payment processed through Chapa
4. Booking confirmed and seats updated

## Customization

### Styling
- Modify `public/css/style.css` for custom styles
- Update Bootstrap theme in templates
- Add custom JavaScript in `public/js/main.js`

### Features
- Add user registration and login
- Implement seat selection visualization
- Add email notifications
- Include movie ratings and reviews

## Security Considerations

- Change default admin credentials
- Use environment variables for secrets
- Implement proper input validation
- Add rate limiting for API endpoints
- Use HTTPS in production

## Deployment

### Heroku Deployment
1. Create Heroku app
2. Set environment variables
3. Deploy using Git

### VPS Deployment
1. Install Node.js and PM2
2. Clone repository
3. Install dependencies
4. Configure reverse proxy (Nginx)
5. Start with PM2

## Support

For issues and questions:
- Check the documentation
- Review error logs
- Contact support team

## License

MIT License - see LICENSE file for details
