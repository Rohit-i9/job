# JobConnect — Full-Stack Job Portal (React + Node/Express + PostgreSQL)

## Quick Start Instructions

### 1. Create PostgreSQL Database
Open **pgAdmin 4** or **psql** and run:
```sql
CREATE DATABASE jobconnect;
```

### 2. Configure Backend Environment
Open `backend/.env` and update `DB_PASS` with the password you set when installing PostgreSQL:
```env
PORT=5000
DB_NAME=jobconnect
DB_USER=postgres
DB_PASS=your_postgres_password
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=jobconnect_academic_secret_key_2026
```

### 3. Run Backend (Terminal 1 in VS Code)
```bash
cd backend
npm install
node seedAdmin.js
npm run dev
```
*Default Admin Credentials:* `admin@jobconnect.com` / `admin123`

### 4. Run Frontend (Terminal 2 in VS Code)
```bash
cd frontend
npm install
npm run dev
```

### 5. Open App
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000
