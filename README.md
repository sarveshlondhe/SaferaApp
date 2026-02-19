# 🔴 Safera — Campus Disaster Intelligence System

Full-stack setup with **React (Vite)** frontend + **Node.js / Express / MongoDB** backend.

---

## 📁 Project Structure

```
Safera/
├── backend/          ← Express + MongoDB API
│   ├── server.js
│   ├── .env          ← ⚠️  Edit this!
│   ├── models/
│   │   ├── User.js
│   │   ├── SOS.js
│   │   └── Contact.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── user.js
│   │   ├── sos.js
│   │   └── contacts.js
│   └── middleware/
│       └── auth.js
└── Frontend/         ← React + Vite
    ├── .env.local    ← ⚠️  Edit if backend URL changes
    └── src/
        ├── api.js    ← All API helpers (auth, user, SOS, contacts)
        ├── App.jsx   ← Protected routes
        └── pages/
```

---

## ⚙️ Setup — Backend

### 1. Install MongoDB
- **Local:** Download from https://www.mongodb.com/try/download/community  
  Run: `mongod` (MongoDB must be running before starting the backend)
- **Cloud (recommended):** Create a free cluster at https://cloud.mongodb.com  
  Get your connection string: `mongodb+srv://<user>:<pass>@cluster0.xxxx.mongodb.net/safera`

### 2. Configure environment
Edit `backend/.env`:
```env
MONGO_URI=mongodb://localhost:27017/safera
# OR for Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/safera

JWT_SECRET=change_this_to_a_long_random_string_in_production
PORT=5000
FRONTEND_URL=http://localhost:5173
```

### 3. Install & run
```bash
cd backend
npm install
npm run dev      # dev mode (with nodemon)
# or
npm start        # production
```

Backend runs at: **http://localhost:5000**

---

## ⚙️ Setup — Frontend

### 1. Configure API URL
`Frontend/.env.local` already has:
```env
VITE_API_URL=http://localhost:5000/api
```
Change this if your backend is on a different URL/port.

### 2. Install & run
```bash
cd Frontend
npm install
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## 🔐 Authentication Flow

| Action | Endpoint | Description |
|--------|----------|-------------|
| Register | `POST /api/auth/register` | Create account (name, email, password, role) |
| Login | `POST /api/auth/login` | Returns JWT token + user object |
| Get Me | `GET /api/auth/me` | Returns current user (requires Bearer token) |

**JWT token** is stored in `localStorage` under key `safera_token`.  
All protected routes send `Authorization: Bearer <token>` header automatically.

---

## 📡 API Endpoints

### Auth
```
POST   /api/auth/register    { name, email, password, role }
POST   /api/auth/login       { email, password }
GET    /api/auth/me          🔒 Bearer token required
```

### User
```
GET    /api/user/profile           🔒 Get my profile
PUT    /api/user/profile           🔒 Update name/phone/department
PUT    /api/user/change-password   🔒 Change password
GET    /api/user/all               🔒 Admin only: list all users
PUT    /api/user/:id/role          🔒 Admin only: change user role
DELETE /api/user/:id               🔒 Admin only: delete user
```

### SOS
```
POST   /api/sos              🔒 Send SOS alert (with optional location + message)
GET    /api/sos/my           🔒 My SOS alerts
GET    /api/sos/all          🔒 Admin only: all SOS alerts
PUT    /api/sos/:id/status   🔒 Admin only: update status (active/acknowledged/resolved)
```

### Emergency Contacts
```
GET    /api/contacts         🔒 My contacts
POST   /api/contacts         🔒 Add contact { name, phone, relation, isEmergency }
PUT    /api/contacts/:id     🔒 Update contact
DELETE /api/contacts/:id     🔒 Delete contact
```

---

## 👤 Roles

| Role | Access |
|------|--------|
| `user` | Dashboard, Alerts, Map, SOS, Contacts, Profile |
| `admin` | Everything above + Admin Dashboard (all users, all SOS alerts) |

---

## 🛡️ Security Features

- Passwords hashed with **bcrypt** (12 rounds)
- **JWT** tokens expire in 7 days
- Route protection on both frontend (React) and backend (middleware)
- Admin-only routes protected server-side
- CORS configured to allow only your frontend URL

---

## 🚀 Deploy to Production

1. Set `MONGO_URI` to your MongoDB Atlas connection string
2. Set `JWT_SECRET` to a strong random string (32+ chars)
3. Set `FRONTEND_URL` to your production frontend domain
4. Set `VITE_API_URL` in frontend to your production backend URL
5. Run `npm run build` in Frontend to get production assets
