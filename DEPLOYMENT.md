# X Scan - Deployment Guide

## Application Overview

X Scan is a production-ready AI-powered mineral, rock, and gemstone identification application with the following features:

### Core Features
- AI image recognition for minerals, rocks, gemstones, and metals
- Real-time camera scanning with animated effects
- Image upload functionality
- GPS location tagging for scans
- Comprehensive mineral database with 15+ minerals
- Detailed mineral information including:
  - Chemical composition
  - Mohs hardness scale
  - Physical properties (color, density, luster)
  - Market value and price per gram
  - Common uses and locations
  - Safety information
  - Fake detection tips
  - Scratch test, magnet test, streak test

### User Features
- User authentication (signup/login)
- Scan history with saved results
- Search functionality for minerals
- PDF export of scan results
- Multi-language support (English, Spanish, French, Chinese)
- Dark mode with animated gradient background
- Offline mode support with service worker

### Community Features
- Community verification system
- Expert verification of scans
- Comments and feedback

### Admin Features
- Admin dashboard with statistics
- Mineral database management (CRUD operations)
- User and scan statistics
- Market price updates

### Design Features
- Animated gradient background
- Floating particle effects
- Scanning line animations
- Neon-style UI with cyan and green accents
- Responsive design for mobile and desktop
- Professional dark theme

## Tech Stack

### Frontend
- React 18
- React Router for navigation
- Vite for build tooling
- Axios for API calls
- jsPDF for PDF generation
- Leaflet for maps
- Lucide React for icons
- Service Worker for offline support

### Backend
- Node.js with Express
- SQLite database
- JWT authentication
- Bcrypt for password hashing
- Multer for file uploads
- CORS enabled

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Start the backend server:
```bash
npm start
```

The backend will run on http://0.0.0.0:3000

### Database Setup

The database initializes automatically on first run with:
- Users table
- Minerals table (pre-seeded with 15+ minerals)
- Scans table
- Verifications table
- Market prices table

Default admin account:
- Email: admin@xscan.com
- Password: admin123

### Frontend Setup

1. Navigate to project root:
```bash
cd /workspace
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on http://localhost:5173

## Production Build

### Build Frontend
```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build
```bash
npm run preview
```

## Environment Variables

Create a `.env` file in the root directory:

```
VITE_API_URL=http://localhost:3000
```

For production, update the API URL to your deployed backend URL.

## API Endpoints

### Authentication
- POST /api/auth/signup - Register new user
- POST /api/auth/login - Login user

### Minerals
- GET /api/minerals - Get all minerals (with search/filter)
- GET /api/minerals/:id - Get mineral by ID

### Scans
- POST /api/scan - Create new scan (with image upload)
- GET /api/scans/history - Get user's scan history
- GET /api/scans/:id - Get scan by ID
- GET /api/export/pdf/:scanId - Export scan as PDF data

### Community
- GET /api/community/scans - Get unverified scans
- POST /api/community/verify/:scanId - Verify a scan

### Admin (requires admin role)
- GET /api/admin/stats - Get dashboard statistics
- GET /api/admin/minerals - Get all minerals (admin view)
- POST /api/admin/minerals - Create new mineral
- PUT /api/admin/minerals/:id - Update mineral
- DELETE /api/admin/minerals/:id - Delete mineral
- POST /api/admin/market-prices - Add market price

### Market Prices
- GET /api/market-prices - Get all market prices

## Database Schema

### Users
- id, username, email, password (hashed), role, created_at

### Minerals
- id, name, category, chemical_composition, color, hardness, density, luster
- common_uses, locations, safety_info, similar_objects
- market_value_min, market_value_max, price_per_gram
- mohs_hardness, streak_test, magnet_test, fake_detection

### Scans
- id, user_id, mineral_id, confidence_score, image_path
- latitude, longitude, location_name, notes
- verified, verified_by, created_at

### Verifications
- id, scan_id, expert_id, verified_mineral_id, comment, created_at

## Features Guide

### Camera Scanning
1. Click "Scan" in navigation
2. Choose "Use Camera" or "Upload Image"
3. If using camera, position object and click "Capture"
4. AI analyzes the image and identifies the mineral
5. View detailed results with confidence score

### GPS Location
- Automatically captures GPS coordinates when scanning
- Add custom location name
- View location on map in scan details

### Multi-language Support
- Click globe icon in header
- Select from English, Spanish, French, or Chinese
- All UI elements translate automatically

### PDF Export
- View any scan result
- Click "Export PDF" button
- PDF includes all mineral information

### Community Verification
1. Navigate to "Community" section
2. View unverified scans from other users
3. Verify or provide feedback
4. Help improve scan accuracy

### Admin Dashboard
1. Login with admin account
2. Navigate to "Admin" section
3. View statistics (users, minerals, scans)
4. Manage mineral database
5. Add, edit, or delete minerals

## Offline Mode

The app includes basic offline support:
- Service worker caches key resources
- Mineral data cached in localStorage
- Works for viewing previously loaded data
- Full functionality requires internet connection

## Mobile Support

The app is fully responsive and optimized for mobile:
- Touch-friendly interface
- Camera access on mobile devices
- GPS location on mobile
- Responsive navigation

## Security Features

- JWT token authentication
- Password hashing with bcrypt
- Protected API routes
- Role-based access control (user/admin)
- CORS configuration
- Input validation

## Performance Optimizations

- Lazy loading for routes
- Image compression for uploads
- Database indexing
- Efficient API calls
- Client-side caching
- Optimized animations

## Troubleshooting

### Backend Issues
- Check if port 3000 is available
- Verify database.db file is created
- Check console logs for errors

### Frontend Issues
- Clear browser cache
- Check if API URL is correct
- Verify backend is running
- Check browser console for errors

### Camera Issues
- Ensure HTTPS in production (camera requires secure context)
- Allow camera permissions in browser
- Test with different browsers

## Production Deployment

### Backend Deployment (CreateOS)
The backend is already configured to run on 0.0.0.0:3000, which is required for CreateOS deployment.

### Frontend Deployment (CreateOS)
The frontend is configured to proxy API requests through Vite dev server or connect directly to backend in production.

### Environment Setup
Update VITE_API_URL to your deployed backend URL before building for production.

## Support

For issues or questions, refer to the codebase documentation or contact the development team.

## License

Proprietary - All rights reserved