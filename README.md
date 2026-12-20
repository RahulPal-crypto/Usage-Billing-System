# Usage & Billing System for a Resource

A simple, modular **Resource Usage & Billing System** built with **Node.js**, **MongoDB (Mongoose)**, and **React**.

### Tech Stack
- **Backend:** Node.js (built-in `http` module, Model–Controller–Route pattern, no Express)
- **Database:** MongoDB with Mongoose
- **Frontend:** React + Vite + Custom CSS (no external UI library)

---

## 1. Data Structures Used

Data is structured in MongoDB using four Mongoose models (`backend/src/models/`):

1. **`User` (`User.js`)**
   - `name` (`String`, required)
   - `email` (`String`, unique, required)
   - `phone` (`String`, optional)

2. **`Resource` (`Resource.js`)**
   - `name` (`String`, unique, required) — e.g., `Conference Room A`
   - `type` (`String`, required) — e.g., `meeting_room`, `gym_equipment`, `workstation`, `parking`
   - `capacity` (`Number`, min `1`, required) — maximum concurrent users allowed
   - `activeCount` (`Number`, default `0`) — currently occupied slots
   - `services` (`Array` of subdocuments) — each resource has one or more services:
     - `name` (`String`, required)
     - `firstHourRate` (`Number`, in INR `₹`, min `0`)
     - `additionalHourRate` (`Number`, in INR `₹`, min `0`)

3. **`Session` (`Session.js`)**
   - `resourceId` (`ObjectId`, ref `Resource`)
   - `userId` (`ObjectId`, ref `User`)
   - `serviceId` (`ObjectId`)
   - `resourceName`, `serviceName`, `userName` (`String`)
   - `startTime` (`Date`, required)
   - `endTime` (`Date`, default `null`)
   - `status` (`'ACTIVE' | 'COMPLETED'`, default `'ACTIVE'`)

4. **`Bill` (`Bill.js`)**
   - `sessionId` (`ObjectId`, unique, ref `Session`)
   - `userId` (`ObjectId`, ref `User`)
   - `userName`, `resourceName`, `serviceName` (`String`)
   - `durationMinutes` (`Number`)
   - `billedHours` (`Number`)
   - `firstHourRate`, `additionalHourRate` (`Number`, INR `₹`)
   - `firstHourCharge`, `additionalHoursCharge`, `totalAmount` (`Number`, INR `₹`)
   - `currency` (`String`, default `'INR'`)

---

## 2. Logic and Approach

### Architecture (Model → Controller → Route)
- **Routes (`backend/src/routes/`)**: Parse URL paths using `path.split('/')` and dispatch to controllers.
- **Controllers (`backend/src/controllers/`)**: Validate inputs, enforce capacity rules, compute billing, and return JSON responses (`res.status(...).json(...)` via a lightweight helper in `server.js` with no Express framework).
- **Models (`backend/src/models/`)**: Mongoose schemas defining collections, types, and constraints.
- **Frontend (`frontend/src/`)**: Modular React components (`ResourceForm`, `ServiceForm`, `StartUsageForm`, `ResourceTable`, `ActiveSessionsTable`, `BillsTable`) talking to the backend via `src/api/api.js`.

### Usage & Capacity Flow
1. **Start Usage (`POST /api/usage/start`)**:
   - Validates `resourceId`, `serviceId`, and `userName`.
   - Atomically checks and reserves a slot using `Resource.findOneAndUpdate({ _id: resourceId, $expr: { $lt: ['$activeCount', '$capacity'] } }, { $inc: { activeCount: 1 } })`.
   - If the resource is already at full capacity, the request is rejected with `409 Conflict`.
   - While `status === 'ACTIVE'`, only `startTime` is tracked — **no charges are calculated**.
2. **Stop Usage & Billing (`POST /api/usage/:id/stop`)**:
   - Atomically transitions the session from `ACTIVE` to `COMPLETED` (prevents double-billing if stopped twice).
   - Frees the occupied slot (`activeCount - 1`).
   - Calculates duration and rounds partial hours up to the next complete hour:
     ```js
     const durationMinutes = Math.max(0, Math.ceil((endTime - startTime) / 60000));
     const billedHours = Math.max(1, Math.ceil(durationMinutes / 60));
     const totalAmount = firstHourRate + (billedHours - 1) * additionalHourRate;
     ```
   - **Example:** `10:00 AM` → `11:20 AM` (`80` minutes) rounds up to `2` hours. With `₹30` first hour and `₹10` additional hour, total bill = `₹40`.

---

## 3. How to Run and Test

### Prerequisites
- **Node.js** (v20+ recommended; tested on `v26.15.1`)
- **MongoDB** (local MongoDB or MongoDB Atlas URI)

### Backend Setup & Run
1. Navigate to `backend/` and install dependencies:
   ```powershell
   cd backend
   npm install
   ```
2. Create `backend/.env` from `backend/.env.example`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017
   DB_NAME=billing_system
   ```
   *(If using MongoDB Atlas, set your Atlas `mongodb+srv://...` connection string in `MONGODB_URI` and ensure your IP is whitelisted in Atlas Network Access.)*
3. Start the backend server:
   ```powershell
   npm run dev
   ```
   Server runs on `http://localhost:5000`.

### Frontend Setup & Run
1. Open a second terminal, navigate to `frontend/`, and install dependencies:
   ```powershell
   cd frontend
   npm install
   ```
2. Start the React app:
   ```powershell
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

### API Endpoints (Testable via Postman)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Check server & MongoDB status |
| `GET` | `/api/users` | List all users |
| `POST` | `/api/users` | Create a user (`name`, `email`, `phone`) |
| `GET` | `/api/resources` | List all resources and their services |
| `POST` | `/api/resources` | Create a resource (`name`, `type`, `capacity`) |
| `PUT` | `/api/resources/:id` | Update a resource (`name`, `type`, `capacity`) |
| `DELETE` | `/api/resources/:id` | Delete a resource (blocked if active sessions exist) |
| `POST` | `/api/resources/:id/services` | Add a service (`name`, `firstHourRate`, `additionalHourRate`) |
| `GET` | `/api/sessions?status=ACTIVE` | List active or completed sessions |
| `POST` | `/api/usage/start` | Start usage (`userId`, `resourceId`, `serviceId`, optional `startTime`) |
| `POST` | `/api/usage/:id/stop` | Stop usage and generate bill (optional `endTime`) |
| `GET` | `/api/bills` | List all generated bills |
| `GET` | `/api/bills/:id` | Get a single bill by ID |

### Sample JSON Request Bodies (Postman)

**1. Create User (`POST /api/users`)**
```json
{
  "name": "Rahul Pal",
  "email": "rahul@example.com",
  "phone": "9876543210"
}
```

**2. Create Resource (`POST /api/resources`)**
```json
{
  "name": "Conference Room A",
  "type": "meeting_room",
  "capacity": 2
}
```

**3. Update Resource (`PUT /api/resources/:id`)**
```json
{
  "name": "Conference Room A",
  "type": "meeting_room",
  "capacity": 4
}
```

**4. Add Service to Resource (`POST /api/resources/:id/services`)**
```json
{
  "name": "Standard Hourly",
  "firstHourRate": 30,
  "additionalHourRate": 10
}
```

**5. Start Usage (`POST /api/usage/start`)**
```json
{
  "userId": "<USER_ID>",
  "resourceId": "<RESOURCE_ID>",
  "serviceId": "<SERVICE_ID>",
  "startTime": "2026-12-21T10:00:00Z"
}
```

**6. Stop Usage & Generate Bill (`POST /api/usage/:id/stop`)**
```json
{
  "endTime": "2026-12-21T11:20:00Z"
}
```

### Testing the Billing Example (`10:00 AM → 11:20 AM = ₹40`)
1. Create a resource with `capacity: 2` and add a service with `firstHourRate: 30`, `additionalHourRate: 10`.
2. Call `POST /api/usage/start` with `"startTime": "2026-12-21T10:00:00Z"`.
3. Call `POST /api/usage/<sessionId>/stop` with `"endTime": "2026-12-21T11:20:00Z"`.
4. Response returns `durationMinutes: 80`, `billedHours: 2`, and `totalAmount: 40` (`INR`).

---

## 4. Technical Assumptions & Details

- **Minimum Billing Unit:** Any usage under 60 minutes (including `0` minutes) is billed as a minimum of **1 hour** (`firstHourRate`).
- **Rounding Rule:** Partial hours beyond a full hour are rounded up via `Math.ceil(durationMinutes / 60)`.
- **Currency:** All service rates and generated bills are stored and displayed in **INR (₹)**.
- **No Web Framework on Backend:** Routing, JSON body parsing, CORS headers, and `res.status().json()` are written manually using Node.js built-in `http`.
- **Dynamic Data Only:** No static/hardcoded seed data is included; all resources, services, sessions, and bills are created dynamically and persisted in MongoDB.
