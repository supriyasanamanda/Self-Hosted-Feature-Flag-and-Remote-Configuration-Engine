[README.md](https://github.com/user-attachments/files/28964333/README.md)
# 🚀 Feature Flag + Remote Config System (Full Stack)

A production-style full-stack system that provides **feature flags, remote configuration, rollouts, and user segmentation**, similar to tools like **LaunchDarkly** and **Firebase Remote Config**.

This project demonstrates a real-world **feature management platform** with real-time updates and database persistence.

---

## 🧠 Tech Stack

- ⚡ FastAPI (App)
- 🗄️ SQLite + SQLAlchemy (Database)
- ⚛️ React + Vite (Frontend)
- 🔌 WebSockets (Real-time communication)

---

## 📌 Features

### 🔹 Feature Flags
- Enable/disable application features instantly
- No need to redeploy application
- Real-time updates across all connected clients

### 🔹 Remote Configuration System
- Key-value configuration storage
- Dynamic updates from admin dashboard
- Live sync using WebSockets

### 🔹 Rollout System
- Percentage-based feature release (0–100%)
- Gradual feature deployment support
- Controlled exposure of features

### 🔹 User Segmentation
- Supports different user groups:
  - `default`
  - `beta`
  - `admin`
- Features can be targeted to specific user segments

### 🔹 Real-time Updates
- WebSocket-based synchronization
- Instant updates across multiple tabs/devices

### 🔹 Database Persistence
- All feature flags and configs stored in SQLite
- No in-memory data loss
- Data persists across restarts

---

## 🏗️ Project Structure

project-root/
|
│   ├── app/
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── config_routes.py
│   │   ├── flag_routes.py
│   │   ├── websocket_manager.py
│   │   └── database.py
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   ├── index.html
│   └── package.json

---

## ⚙️ Backend Setup

### 1. Install dependencies
pip install fastapi uvicorn sqlalchemy

### 2. Run backend server
uvicorn app.main:app --reload

Backend runs at:
http://127.0.0.1:8000
---

## 💻 Frontend Setup

### 1. Install dependencies
npm install

### 2. Start frontend
npm run dev

Frontend runs at:
http://localhost:5173

---

## 🔌 WebSocket Connection

ws://127.0.0.1:8000/ws

Used for:
- Real-time feature flag updates
- Real-time configuration updates
- Live UI synchronization

---

## 📡 API Endpoints

### Feature Flags
GET    /flags/
POST   /flags/

### Remote Configs
GET    /configs/
POST   /configs/

---

## 🧪 How It Works (Demo Flow)

1. Open the admin dashboard (React UI)
2. Create or update feature flags/configs
3. Open another browser tab (client view)
4. Changes reflect instantly via WebSockets
5. Test rollouts and segmentation behavior

---

## 📊 Example Config

{
  "key": "new_ui",
  "value": "enabled",
  "rollout": 30,
  "segment": "beta"
}

Result:
Only 30% of beta users will see this feature

---

## 🚀 Key Highlights

- Full-stack real-time system
- Production-style architecture
- Feature flag management system
- Remote configuration engine
- Rollout + segmentation logic
- WebSocket-based live updates

---

## 📸 Screenshots

(Add screenshots of your dashboard UI here for better presentation)

---

## 📌 Future Improvements

- Authentication system (Admin login)
- Audit logs (track changes)
- PostgreSQL migration
- Docker deployment
- Role-based access control

---

## 👨‍💻 Author

Built as a full-stack system design project demonstrating:

- Feature flagging systems
- Remote configuration management
- Real-time WebSocket architecture
- Scalable backend design principles
