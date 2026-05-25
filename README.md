# CrisisNet

A comprehensive emergency and crisis management system designed to streamline emergency response operations through real-time request tracking, role-based dashboards, and geo-spatial visualization.

## Overview

CrisisNet is a full-stack web application that provides emergency responders and administrators with tools to manage, track, and respond to crisis situations efficiently. The system features separate dashboards for administrators and regular users, real-time mapping capabilities, and comprehensive analytics for emergency management.

## Tech Stack

### Frontend
- **React 19** - UI library with latest features
- **TypeScript 6** - Type-safe development
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **React Router 7** - Client-side routing
- **Leaflet & React-Leaflet** - Interactive mapping
- **Recharts** - Data visualization and charts
- **Lucide React** - Icon library

### Backend
- **Flask** - Lightweight Python web framework
- **Flask-CORS** - Cross-Origin Resource Sharing support
- **Python** - Backend logic and database operations

## Project Structure

```
idealab4/
├── backend/
│   ├── app.py              # Flask application entry point
│   ├── database.py         # Database operations and models
│   └── requirements.txt    # Python dependencies
└── crisisNet/              # React frontend
    ├── src/
    │   ├── components/     # Reusable React components
    │   │   ├── AdminChart.tsx
    │   │   ├── AdminPanel.tsx
    │   │   ├── MapWithMarkers.tsx
    │   │   ├── SafetyTips.tsx
    │   │   ├── EmergencyNumbers.tsx
    │   │   └── UserForm.tsx
    │   ├── pages/         # Page components
    │   │   ├── AdminDashboard.tsx
    │   │   ├── AdminLogin.tsx
    │   │   ├── UserDashboard.tsx
    │   │   └── RoleSelection.tsx
    │   ├── services/      # API and utility services
    │   ├── types/         # TypeScript type definitions
    │   ├── App.tsx        # Main App component
    │   └── main.tsx       # React entry point
    ├── package.json
    ├── vite.config.ts
    └── tsconfig.json
```

## Features

- **Role-Based Access**: Separate interfaces for administrators and users
- **Real-Time Mapping**: Interactive maps with location markers for crisis incidents
- **Request Management**: Submit, track, and resolve emergency requests
- **Admin Dashboard**: Analytics, charts, and comprehensive request management
- **User Dashboard**: Submit emergency requests and access safety information
- **Emergency Numbers**: Quick access to emergency contact information
- **Safety Tips**: Contextual safety guidance for users
- **Request Prioritization**: Categorize requests by urgency levels
- **Statistics & Analytics**: Visual representation of request data and response metrics

## Installation

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Python** (v3.8 or higher)
- **pip** - Python package manager

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a Python virtual environment (recommended):
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install Python dependencies:
```bash
pip install -r requirements.txt
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd crisisNet
```

2. Install Node dependencies:
```bash
npm install
```

## Running the Application

### Start the Backend

From the `backend/` directory:
```bash
python app.py
```

The backend server will run on `http://localhost:5000` (or as configured in Flask).

### Start the Frontend

From the `crisisNet/` directory:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` (Vite default port).

### Build for Production

Frontend build:
```bash
npm run build
```

Compiled files will be in the `dist/` directory.

## Available Scripts

### Frontend Scripts
- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run lint` - Run ESLint checks
- `npm run preview` - Preview production build locally

## API Endpoints

### Core Endpoints
- `POST /submit` - Submit a new emergency request
- `GET /requests` - Retrieve all requests
- `PUT /resolve/<request_id>` - Mark request as resolved
- `GET /stats` - Get statistics and analytics data

## Usage

1. **For Users**:
   - Navigate to the application home page
   - Select "User" role
   - Fill out the emergency request form
   - Track your submitted requests on the dashboard
   - Access safety tips and emergency numbers

2. **For Administrators**:
   - Select "Admin" role and log in
   - View analytics and request statistics
   - Access priority list of incoming requests
   - View locations of incidents on the interactive map
   - Resolve and manage emergency requests

## Development

### Code Quality
- **ESLint** configured for TypeScript and React best practices
- **TypeScript** provides type safety across the codebase
- Follow the established component structure for consistency

### Contributing

1. Create a feature branch: `git checkout -b feature/your-feature-name`
2. Make your changes and test thoroughly
3. Commit with clear messages: `git commit -m "Add feature description"`
4. Push to your branch: `git push origin feature/your-feature-name`
5. Submit a pull request with a detailed description

## Performance Optimizations

- **Vite**: Fast development server with hot module replacement
- **React 19**: Latest performance improvements and features
- **Tailwind CSS 4**: Optimized utility-first styling
- **React Router 7**: Efficient client-side routing

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support & Issues

For bugs, feature requests, or questions, please open an issue on GitHub with detailed information about the problem or suggestion.

## Future Enhancements

- Real-time notifications for status updates
- Mobile app version
- Advanced filtering and search capabilities
- Integration with emergency services APIs
- Multi-language support
- SMS and push notification alerts

---

**Built with ❤️ for emergency response management**
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
