# SmartTrip Architect / AiTravelPlanner

Full-Stack MERN (MongoDB, Express.js, React, Node.js) application development environment.

## Architecture

- **`backend/`**: Node.js + Express + Mongoose API server (Port 5000)
- **`frontend/`**: React 18 + Vite + Tailwind CSS single page app (Port 5173)

## Quick Start

### 1. Setup & Run Backend

```bash
cd backend
npm install
# Configure MongoDB URI in .env if needed (default: mongodb://127.0.0.1:27017/smarttrip)
npm run dev
```

### 2. Setup & Run Frontend

```bash
cd frontend
npm install
npm run dev
```

### 3. Proof of Concept / Health Check

Open `http://localhost:5173` in your browser. The application will query `http://localhost:5000/api/status` and report server status and MongoDB connectivity status.
