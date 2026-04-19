# Golf Hero Platform

A comprehensive full-stack web application for golf performance tracking, subscription management, charity fundraising, and monthly prize draws.

## Features

- **User Authentication**: Secure registration and login system
- **Subscription Engine**: Monthly and yearly subscription plans
- **Score Entry**: Enter golf scores in Stableford format
- **Monthly Draws**: Participate in monthly prize draws (random or performance-based)
- **Charity Integration**: Support charities of choice with portion of subscription
- **Admin Dashboard**: Comprehensive admin tools and statistics
- **Responsive Design**: Modern, engaging UI that works on all devices

## Project Structure

```
golf-hero-platform/
├── server/                 # Backend (Node.js/Express)
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── controllers/        # Business logic
│   ├── middleware/         # Custom middleware
│   ├── utils/             # Utility functions
│   ├── index.js           # Server entry point
│   └── package.json
├── client/                # Frontend (React/Vite)
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom hooks
│   │   ├── utils/         # Utility functions & API
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── vite.config.js
│   ├── index.html
│   └── package.json
├── package.json           # Root package.json
└── README.md

```

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **Stripe** - Payment processing

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Zustand** - State management
- **TailwindCSS** - Utility-first CSS

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
   - MongoDB connection string
   - JWT secret
   - Stripe keys (optional)

5. Start the server:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

### Run Both Simultaneously

From the root directory:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify` - Verify token

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile
- `GET /api/users/leaderboard/monthly` - Get leaderboard

### Scores
- `POST /api/scores` - Create score
- `GET /api/scores/user/:userId` - Get user scores
- `PUT /api/scores/:id` - Update score
- `DELETE /api/scores/:id` - Delete score

### Subscriptions
- `POST /api/subscriptions` - Create subscription
- `GET /api/subscriptions/:userId` - Get subscription
- `PUT /api/subscriptions/:id/cancel` - Cancel subscription

### Draws
- `GET /api/draws/current` - Get active draw
- `GET /api/draws/:month` - Get draw by month
- `GET /api/draws` - Get all draws (paginated)

### Charities
- `GET /api/charities` - Get all charities
- `GET /api/charities/:id` - Get charity details

### Admin
- `GET /api/admin/stats` - Get platform statistics
- `GET /api/admin/users` - Get all users
- `POST /api/admin/draws/create` - Create new draw
- `PUT /api/admin/draws/:id/execute` - Execute draw

## User Roles

- **User**: Standard subscriber with access to score entry, draws, and charity selection
- **Admin**: Full access to platform management, user management, and draw creation

## Database Models

### User
- Basic info, email, password
- Subscription status
- Total scores entered
- Charity selection
- Role (user/admin)

### Score
- User ID, date, course name
- Stableford points
- Hole-by-hole breakdown
- Player handicap

### Subscription
- User ID, plan type (monthly/yearly)
- Status, pricing
- Charity association
- Payment method

### Draw
- Month, status
- Prize pool breakdown
- Winners list
- Draw algorithm

### Charity
- Name, description, category
- Website, logo
- Total contributions
- Supporter count

## Features Overview

### Subscription Engine
- Flexible pricing (monthly $9.99, yearly $99.99)
- Automatic renewal
- Charity contribution tracking
- Payment integration ready (Stripe)

### Score Tracking
- Enter Stableford format scores
- Course information
- Hole-by-hole breakdown
- Score history and analytics

### Monthly Draws
- Two draw algorithms: random and performance-based
- Configurable prize pools
- Winner notifications
- Draw history and results

### Charity Integration
- Multiple charities across categories
- Support tracking
- Automatic contribution calculations
- Charity leaderboards

### Admin Tools
- User management
- Platform statistics
- Draw creation and execution
- Revenue tracking

## Environment Variables

```env
# Database
MONGODB_URI=mongodb://localhost:27017/golf-hero

# JWT
JWT_SECRET=your_jwt_secret_key_here

# Server
PORT=5000
NODE_ENV=development

# Payment (Optional)
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

## Development Notes

- The API server runs on port 5000
- The frontend runs on port 3000
- CORS is enabled for local development
- Authentication uses JWT stored in localStorage
- MongoDB indexes are configured for optimal performance

## Future Enhancements

- Email notifications for draw winners
- Payment processing integration
- Social sharing features
- Mobile app
- Advanced analytics and insights
- Handicap calculation automation
- Course database integration

## License

ISC

## Support

For issues and questions, please contact: support@digitalhero es.co.in

---

**Created by Digital Heroes for Full-Stack Training Program**
