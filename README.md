# Work Center Management System

A full-stack application for managing plants, departments, cost centers, and work centers with proper hierarchical relationships.

## 🏗️ Project Structure

```
task/
├── backend/                 # Node.js + Express API
│   ├── controllers/         # Request handlers
│   ├── services/           # Business logic
│   ├── factory/            # Database operations
│   ├── routes/             # API routes
│   ├── db/                 # Database schema and connection
│   └── validations/        # Input validation
├── frontend/               # React frontend
│   ├── src/
│   │   ├── api/           # API client
│   │   ├── forms/         # React forms
│   │   ├── pages/         # React pages
│   │   └── styles/        # CSS styles
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- PostgreSQL database
- npm or yarn

### 1. Database Setup

Create a PostgreSQL database and update the environment variables:

```bash
# Create database
createdb work_center_db
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Update .env with your database credentials
# DB_HOST=localhost
# DB_PORT=5432
# DB_USER=postgres
# DB_PASSWORD=your_password
# DB_NAME=work_center_db

# Run database migrations
npm run migration:push

# Start development server
npm run dev
```

The backend API will run on `http://localhost:3000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

The frontend will run on `http://localhost:3001` (or another available port)

## 📡 API Endpoints

### Plants
- `GET /api/plants` - Get all plants
- `POST /api/plants` - Create plant
- `GET /api/plants/:id` - Get plant by ID
- `PUT /api/plants/:id` - Update plant
- `DELETE /api/plants/:id` - Delete plant

### Departments
- `GET /api/departments` - Get all departments
- `GET /api/departments/by-plant?plantId=:id` - Get departments by plant
- `POST /api/departments` - Create department
- `GET /api/departments/:id` - Get department by ID
- `PUT /api/departments/:id` - Update department
- `DELETE /api/departments/:id` - Delete department

### Cost Centers
- `GET /api/cost-centers` - Get all cost centers
- `GET /api/cost-centers/by-plant?plantId=:id` - Get cost centers by plant
- `GET /api/cost-centers/by-department?depId=:id` - Get cost centers by department
- `POST /api/cost-centers` - Create cost center
- `GET /api/cost-centers/:id` - Get cost center by ID
- `PUT /api/cost-centers/:id` - Update cost center
- `DELETE /api/cost-centers/:id` - Delete cost center

### Work Centers
- `GET /api/work-centers` - Get all work centers
- `POST /api/work-centers` - Create work center
- `GET /api/work-centers/:id` - Get work center by ID
- `PUT /api/work-centers/:id` - Update work center
- `DELETE /api/work-centers/:id` - Delete work center

## 🗄️ Database Schema

The application uses a hierarchical structure:

```
Plants (1) → (N) Departments (1) → (N) Cost Centers (1) → (N) Work Centers
```

### Tables:
- **plants**: id, plant_name, plant_location, plant_code, description
- **departments**: id, plant_id, dep_name, dep_code, dep_description
- **cost_centers**: id, plant_id, dep_id, cost_center_name, cost_center_code, description
- **work_centers**: id, plant_id, dep_id, cost_center_id, work_name, work_code, work_description

## 🔧 Features

### ✅ Fixed Issues
1. **SQL INSERT Error**: Fixed parameter mismatch in work_center creation by excluding auto-incrementing ID fields
2. **API Endpoints**: All dropdown data fetching endpoints are properly implemented
3. **Error Handling**: Comprehensive error handling with proper HTTP status codes
4. **Database Connection**: Fixed async connection issues

### 🎯 Current Features
- Hierarchical data management (Plants → Departments → Cost Centers → Work Centers)
- Cascading dropdowns in forms
- CRUD operations for all entities
- Proper foreign key relationships
- Input validation
- Error handling with meaningful messages
- Responsive UI

## 🐛 Troubleshooting

### Common Issues:

1. **Database Connection Error**
   - Ensure PostgreSQL is running
   - Check .env file credentials
   - Verify database exists

2. **Dropdown Not Loading**
   - Check browser console for API errors
   - Verify backend server is running
   - Check network tab in browser dev tools

3. **CORS Issues**
   - Backend runs on port 3000
   - Frontend runs on different port (usually 3001)
   - CORS is configured in backend

### Testing API Endpoints:

Use the provided test script:
```bash
node test-api.js
```

## 📝 Development Notes

- Backend uses Express.js with Drizzle ORM
- Frontend uses React with Axios for API calls
- PostgreSQL database with proper foreign key constraints
- Modular architecture with separation of concerns
- Comprehensive error handling throughout the stack
