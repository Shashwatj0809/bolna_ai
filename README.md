# 🏥 TMH Hospital — Voice AI Appointment Booking System

A production-grade **Voice AI Appointment Booking System** powered by [Bolna.ai](https://bolna.ai). Users initiate a phone call from a web interface, a Bolna Voice AI agent conducts the conversation, extracts structured appointment data, and sends it back via webhook — all displayed live on the frontend.

---

## 📸 Screenshots

| Light Mode | Dark Mode |
|---|---|
| Clean white & blue glassmorphic UI | Deep blue & black high-contrast UI |

---

## 🧠 System Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        TMH Hospital Booking System                      │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│   ┌──────────┐     ┌──────────────┐     ┌──────────┐     ┌──────────┐  │
│   │  React   │────▶│  Spring Boot │────▶│ Bolna AI │────▶│  Phone   │  │
│   │ Frontend │◀────│   Backend    │◀────│   API    │◀────│  (User)  │  │
│   └──────────┘     └──────────────┘     └──────────┘     └──────────┘  │
│                           ▲                                             │
│                           │  Webhook (via ngrok)                        │
│                           │                                             │
│                    ┌──────┴───────┐                                      │
│                    │ Bolna Cloud  │                                      │
│                    │ (Post-call)  │                                      │
│                    └──────────────┘                                      │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 🔁 Complete Application Flow

```
Step 1: User opens http://localhost:5174 in browser
           │
           ▼
Step 2: User enters phone number (+91...) and clicks "Start Appointment Call"
           │
           ▼
Step 3: Frontend sends POST /api/start-call { phone } to Spring Boot backend
           │
           ▼
Step 4: Backend calls Bolna API:
         POST https://api.bolna.ai/call
         {
           "agent_id": "<AGENT_ID>",
           "recipient_phone_number": "+91..."
         }
         Headers: Authorization: Bearer <API_KEY>
           │
           ▼
Step 5: Bolna initiates a voice call to the user's phone
           │
           ▼
Step 6: AI Agent conducts conversation:
         - Asks for department, doctor preference, date, time
         - Validates information
         - Confirms booking details
           │
           ▼
Step 7: Call ends → Bolna extracts structured data:
         {
           "department": "Cardiology",
           "doctor_name": "Dr. Sharma",
           "date": "2026-04-06",
           "time": "17:00",
           "patient_name": "John"
         }
           │
           ▼
Step 8: Bolna sends POST to webhook:
         https://<ngrok-url>/api/webhook/bolna
           │
           ▼
Step 9: Backend processes webhook:
         - Validates time (9 AM – 8 PM)
         - Assigns doctor if not specified
         - Generates appointment ID (APT-<timestamp>)
         - Stores in memory
           │
           ▼
Step 10: Frontend polls GET /api/appointments/latest every 5 seconds
         → Detects new appointment → Displays confirmation card
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19 + Vite + Tailwind CSS v3 |
| **Backend** | Java 21 + Spring Boot 3.2.4 + Maven |
| **Voice AI** | Bolna.ai API (outbound calls + webhook) |
| **Tunnel** | ngrok (exposes local backend for webhooks) |

---

## 📁 Project Structure

```
Bolna.ai/
├── README.md                          ← You are here
│
├── backend/                           ← Java Spring Boot Backend
│   ├── pom.xml                        ← Maven dependencies
│   ├── src/main/
│   │   ├── resources/
│   │   │   └── application.properties ← API keys & port config
│   │   └── java/com/hospital/booking/
│   │       ├── BookingApplication.java      ← Main entry point
│   │       ├── config/
│   │       │   └── CorsConfig.java          ← CORS configuration
│   │       ├── controller/
│   │       │   └── ApiController.java       ← REST endpoints
│   │       ├── model/
│   │       │   ├── Appointment.java         ← Appointment data model
│   │       │   └── CallRequest.java         ← Call request model
│   │       └── service/
│   │           ├── AppointmentService.java  ← Booking logic & validation
│   │           └── BolnaService.java        ← Bolna API integration
│   └── mvnw / mvnw.cmd                     ← Maven wrapper
│
└── frontend/                          ← React + Vite Frontend
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js             ← Tailwind theme & animations
    ├── postcss.config.js              ← PostCSS with Tailwind plugin
    └── src/
        ├── main.jsx                   ← React entry point
        ├── index.css                  ← Global styles & theme definitions
        ├── App.jsx                    ← Main app with theme toggle & polling
        └── components/
            ├── CallPanel.jsx          ← Phone input + call initiation
            └── AppointmentCard.jsx    ← Appointment result card
```

---

## 🚀 How to Run

### Prerequisites
- **Java 17+** (Java 21 recommended)
- **Node.js 18+**
- **ngrok** installed ([download](https://ngrok.com/download))
- **Bolna.ai account** with an Agent configured

### 1. Configure API Keys

Edit `backend/src/main/resources/application.properties`:
```properties
server.port=8081
bolna.api.key=YOUR_BOLNA_API_KEY
bolna.agent.id=YOUR_BOLNA_AGENT_ID
```

### 2. Start the Backend
```bash
cd backend
./mvnw spring-boot:run
```
Backend runs on `http://localhost:8081`

### 3. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5174` (or next available port)

### 4. Start ngrok
```bash
ngrok http 8081
```
Copy the HTTPS forwarding URL (e.g., `https://abc123.ngrok-free.app`)

### 5. Configure Bolna Webhook

1. Go to [Bolna Dashboard](https://platform.bolna.ai)
2. Select your Agent → **Analytics** tab
3. Under **"Push all execution data to webhook"**, paste:
   ```
   https://YOUR-NGROK-URL/api/webhook/bolna
   ```
4. Save the agent

### 6. Test It!

1. Open `http://localhost:5174` in your browser
2. Enter your phone number (e.g., `+919876543210`)
3. Click **"Start Appointment Call"**
4. Answer the call and speak to the AI agent
5. Watch the confirmation card appear automatically!

---

## 🧩 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/start-call` | Initiates a Bolna voice call. Body: `{ "phone": "+91..." }` |
| `POST` | `/api/webhook/bolna` | Receives extracted data from Bolna after call ends |
| `GET` | `/api/appointments` | Returns all booked appointments |
| `GET` | `/api/appointments/latest` | Returns the most recent appointment |

---

## 👨‍⚕️ Doctor Database

| Department | Available Doctors |
|------------|-------------------|
| Cardiology | Dr. Sharma, Dr. Mehta |
| Dermatology | Dr. Gupta |
| Orthopedics | Dr. Singh |

If the user doesn't specify a doctor, the system automatically assigns the first available doctor from the requested department.

---

## ✅ Validation Rules

- **Time**: Must be between 9:00 AM and 8:00 PM
- **Doctor**: Auto-assigned if not specified by caller
- **Appointment ID**: Generated as `APT-<timestamp>` for uniqueness

---

## 🎨 UI Features

- **Dual Theme**: White & Blue (light) ↔ Black & Blue (dark), toggleable
- **Glassmorphism**: Frosted glass card effects with backdrop blur
- **Micro-animations**: Fade-in, slide-up, and pulse effects
- **Real-time polling**: Automatically detects new appointments
- **Responsive**: Works on desktop and mobile screens

---

## 🧪 Test Scenarios

1. **"Book cardiology appointment tomorrow at 5 PM"** → Should book with first available cardiologist
2. **"I want Dr. Mehta at 6 PM"** → Should book specifically with Dr. Mehta
3. **"Book appointment"** → Agent should ask follow-up questions for missing info

---

## 📝 License

This project is a demo/educational application built for the TMH Hospital Voice AI Booking System concept.
