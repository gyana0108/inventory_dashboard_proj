# Inventory Movement Dashboard

## Stack
- **Backend**: Spring Boot 3 (Java 17), Maven
- **Frontend**: React 18, Vite, Recharts, Axios

## Running the App

### Backend
```bash
cd backend
mvn spring-boot:run
# Runs on http://localhost:8080
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

## How It Works
1. Upload the `mock-movements-10000.json` via the UI
2. The browser computes SHA-256 using the Web Crypto API
3. Backend recomputes the hash and compares; if valid, persists the file
4. Use filters (date range, type, warehouse) to query `/api/movements`
5. Charts and table update reactively

## Trade-offs
- Data is stored as a flat JSON file (not a DB) for simplicity
- No auth/multi-user isolation; single shared file on backend
- Frontend SHA is computed client-side (Web Crypto API) — no external library needed