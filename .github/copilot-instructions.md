# Golf Hero Platform - Copilot Instructions

## Project Overview
This is a full-stack web application for golf performance tracking with subscription management, charity fundraising, and monthly prize draws. It's designed as a training project for full-stack development.

## Quick Start

### Prerequisites
- Node.js v16 or higher
- MongoDB (local or Atlas connection)
- npm or yarn

### Initial Setup

1. **Install Dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install backend dependencies
   cd server && npm install
   
   # Install frontend dependencies
   cd ../client && npm install
   ```

2. **Configure Environment**
   - Copy `server/.env.example` to `server/.env`
   - Update MongoDB connection string
   - Set JWT secret (change in production)
   - Optional: Add Stripe keys

3. **Start Development**
   - From root: `npm run dev` (runs both server and client)
   - Or separately:
     - Backend: `cd server && npm run dev`
     - Frontend: `cd client && npm run dev`

## Project Structure

- **Backend**: `/server` - Express.js API
  - Routes: Authentication, Users, Scores, Subscriptions, Draws, Charities, Admin
  - Models: User, Score, Draw, Charity, Subscription
  - Middleware: Authentication, validation

- **Frontend**: `/client` - React 18 + Vite
  - Pages: Login, Register, Dashboard, ScoreEntry, Charities, DrawResults, AdminPanel
  - Components: Navigation, reusable UI components
  - Utils: API client, state management (Zustand)

## Key Features

1. **User Management**
   - Registration and authentication
   - Profile management
   - Role-based access (user/admin)

2. **Score Tracking**
   - Stableford format score entry
   - Course and handicap information
   - Score history

3. **Subscription Management**
   - Monthly and yearly plans
   - Status tracking
   - Charity association

4. **Monthly Draws**
   - Random and performance-based algorithms
   - Prize pool management
   - Winner tracking

5. **Charity Integration**
   - Multiple charity support
   - Contribution tracking
   - Category filtering

6. **Admin Panel**
   - Platform statistics
   - User management
   - Draw creation and execution

## Development Guidelines

### Adding a New Feature

1. Create API endpoint in `/server/routes/`
2. Define or update MongoDB schema in `/server/models/`
3. Add API client method in `/client/src/utils/api.js`
4. Create React component in `/client/src/pages/` or `/client/src/components/`
5. Add styling with CSS modules or CSS files
6. Test with Postman/Thunder Client for API

### Database Schema Updates

- Models are defined using Mongoose in `/server/models/`
- Add validation and indexing as needed
- Run migrations if schema changes on existing data

### API Response Format

```json
{
  "success": true,
  "data": {},
  "message": "Optional message"
}
```

Or for errors:
```json
{
  "message": "Error description"
}
```

### Component Development

- Use functional components with hooks
- Manage state with Zustand (global) or useState (local)
- Use Axios for API calls
- Apply consistent styling with the existing CSS

## Testing

### Manual Testing
- Use Postman/Thunder Client for API endpoints
- Browser DevTools for frontend debugging
- Check MongoDB directly for data verification

### Before Deployment
- Test all authentication flows
- Verify API error handling
- Check responsive design on mobile
- Test with different user roles

## Deployment Checklist

- [ ] Set production environment variables
- [ ] Enable HTTPS
- [ ] Configure CORS for production domain
- [ ] Set up email notifications
- [ ] Configure payment gateway (Stripe)
- [ ] Set up database backups
- [ ] Enable logging
- [ ] Test all features in production environment

## Common Issues & Solutions

**MongoDB Connection Error**
- Ensure MongoDB is running locally or check Atlas connection string
- Verify IP whitelist in Atlas if using cloud

**CORS Issues**
- Check frontend URL is whitelisted in server CORS config
- Ensure API calls use correct base URL

**Authentication Failures**
- Verify JWT secret matches between requests
- Check token expiration
- Ensure token is sent in Authorization header

**Port Already in Use**
- Change port in server/.env or client/vite.config.js
- Or kill process: `lsof -ti:3000 | xargs kill -9`

## Code Style

- Use consistent indentation (2 spaces)
- Follow naming conventions: camelCase for JS, kebab-case for CSS
- Add comments for complex logic
- Keep components focused and modular

## Resources

- [Express Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [Vite Documentation](https://vitejs.dev/)

## Support & Contact

For questions or issues, refer to the main README.md or contact the development team.

---

**Status**: Active Development
**Last Updated**: 2026
**Version**: 1.0.0
