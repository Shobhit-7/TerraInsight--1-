# TerraInsight

TerraInsight is a comprehensive geospatial analytics platform that leverages AI/ML techniques to analyze earth observation and satellite data. It provides interactive visualizations, data processing pipelines, and advanced analytics capabilities for environmental monitoring, urban planning, and climate analysis.

## Features

- **Interactive Map Visualizations** - Dynamic maps with satellite data overlays and analytics results
- **Data Ingestion & Processing** - Upload and process various geospatial data formats
- **AI-Powered Analytics** - Automated analysis of vegetation, urban development, water bodies, and more
- **Real-time Processing** - Background processing jobs with progress monitoring
- **Responsive Design** - Works seamlessly across desktop and mobile devices
- **RESTful API** - Comprehensive backend API for data access and processing

## Architecture

The project is organized as a monorepo with three main packages:

```
TerraInsight/
├── client/          # React frontend application
├── server/          # Node.js/Express backend API
├── shared/          # Shared TypeScript types and utilities
└── package.json     # Root package.json with workspace configuration
```

## Tech Stack

### Frontend (Client)
- **React 18** with TypeScript
- **Leaflet** for interactive maps
- **React-Leaflet** for React integration
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **Axios** for API communication

### Backend (Server)
- **Node.js** with **Express.js**
- **TypeScript** for type safety
- **CORS, Helmet, Morgan** for security and logging
- **Multer** for file uploads
- **Node-cron** for scheduled tasks

### Shared
- **TypeScript** types and interfaces
- **Utility functions** for common operations
- **Constants** for configuration

## Quick Start

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Shobhit-7/TerraInsight.git
cd TerraInsight
```

2. Install dependencies for all packages:
```bash
npm run install:all
```

3. Set up environment variables:
```bash
# Client environment
cp client/.env.example client/.env

# Server environment
cp server/.env.example server/.env
```

4. Build shared package:
```bash
npm run build:shared
```

5. Start development servers:
```bash
npm run dev
```

This will start:
- Frontend development server at `http://localhost:3000`
- Backend API server at `http://localhost:5000`

### Individual Package Commands

```bash
# Start only frontend
npm run dev:client

# Start only backend
npm run dev:server

# Build all packages
npm run build

# Build individual packages
npm run build:client
npm run build:server
npm run build:shared
```

## API Endpoints

### Satellite Data
- `GET /api/satellite-data` - Retrieve satellite data with filtering
- `POST /api/satellite-data/upload` - Upload new satellite data

### Analytics
- `GET /api/analytics` - Get analytics results
- `POST /api/analytics/analyze` - Create new analysis

### Processing
- `GET /api/processing/jobs` - Get processing jobs
- `POST /api/processing/jobs` - Create new processing job

### Maps & User
- `GET /api/maps/layers` - Get available map layers
- `GET /api/user/profile` - Get user profile

## Usage

1. **View Map**: The main interface displays an interactive map with satellite data points and analytics results
2. **Browse Data**: Use the left panel to search and filter available satellite datasets
3. **Run Analytics**: Use the right panel to start various types of analysis (vegetation, urban development, water detection, etc.)
4. **View Results**: Analytics results appear as markers on the map with detailed information in popups

## Data Formats Supported

- **Satellite Imagery**: TIFF, JP2, PNG, JPEG
- **Vector Data**: GeoJSON, KML, Shapefile
- **Metadata Formats**: JSON, XML

## Analysis Types

- **Vegetation Analysis**: NDVI calculation and vegetation health monitoring
- **Urban Development**: Change detection and building identification
- **Water Detection**: Water body mapping and quality assessment
- **Deforestation**: Forest cover change analysis
- **Climate Analysis**: Environmental change monitoring

## Development

### Project Structure

```
client/src/
├── components/          # React components
│   ├── Map/            # Map component with Leaflet integration
│   ├── Header/         # Application header
│   ├── DataPanel/      # Satellite data browser
│   └── AnalyticsPanel/ # Analytics controls and results
├── hooks/              # Custom React hooks
├── services/           # API service functions
├── styles/             # CSS styles
└── types/              # TypeScript type definitions

server/src/
├── controllers/        # Request handlers
├── routes/            # API route definitions
├── services/          # Business logic services
├── middleware/        # Express middleware
└── types/             # TypeScript type definitions

shared/src/
├── types.ts           # Shared TypeScript interfaces
├── constants.ts       # Application constants
└── utils.ts           # Utility functions
```

### Adding New Features

1. **Shared Types**: Define interfaces in `shared/src/types.ts`
2. **Backend API**: Add routes and controllers in `server/src/`
3. **Frontend Components**: Create React components in `client/src/components/`
4. **API Integration**: Use hooks in `client/src/hooks/` for data fetching

## Deployment

### Production Build

```bash
npm run build
```

### Environment Variables

#### Client (.env)
```
VITE_API_URL=https://your-api-domain.com
```

#### Server (.env)
```
PORT=5000
NODE_ENV=production
CORS_ORIGIN=https://your-frontend-domain.com
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Team

- **Shobhit Shukla** - BTech 3rd Year, AIML
- **Charu Awasthi** - BTech 3rd Year, AIML

## Support

For support and questions, please open an issue in the GitHub repository or contact the development team.

---

**TerraInsight** - Empowering geospatial intelligence through advanced analytics and visualization.
