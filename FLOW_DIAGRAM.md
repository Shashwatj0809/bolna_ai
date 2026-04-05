# 🔁 TMH Hospital — Detailed Flow Diagram

This document provides detailed visual flow diagrams of the entire system using Mermaid notation.

---

## 1. High-Level Architecture

```mermaid
graph TB
    subgraph "User's Browser"
        A[React Frontend<br/>localhost:5174]
    end

    subgraph "Local Machine"
        B[Spring Boot Backend<br/>localhost:8081]
    end

    subgraph "Internet"
        C[ngrok Tunnel<br/>*.ngrok-free.app]
        D[Bolna AI Cloud<br/>api.bolna.ai]
    end

    subgraph "User"
        E[📱 Phone]
    end

    A -->|POST /api/start-call| B
    B -->|POST /call| D
    D -->|Voice Call| E
    E -->|Conversation| D
    D -->|Webhook POST| C
    C -->|Forward| B
    B -->|Poll GET /api/appointments/latest| A

    style A fill:#3b82f6,stroke:#1e40af,color:#fff
    style B fill:#059669,stroke:#047857,color:#fff
    style C fill:#8b5cf6,stroke:#6d28d9,color:#fff
    style D fill:#f59e0b,stroke:#d97706,color:#fff
    style E fill:#ef4444,stroke:#dc2626,color:#fff
```

---

## 2. Call Initiation Sequence

```mermaid
sequenceDiagram
    participant U as 👤 User (Browser)
    participant FE as ⚛️ React Frontend
    participant BE as ☕ Spring Boot Backend
    participant BA as 🤖 Bolna API
    participant PH as 📱 User's Phone

    U->>FE: Enter phone number
    U->>FE: Click "Start Appointment Call"
    FE->>BE: POST /api/start-call<br/>{ "phone": "+91..." }
    BE->>BA: POST https://api.bolna.ai/call<br/>Authorization: Bearer <API_KEY><br/>{ "agent_id": "...", "recipient_phone_number": "+91..." }
    BA-->>BE: { "call_id": "...", "status": "queued" }
    BE-->>FE: 200 OK { success }
    FE->>FE: Show "Call in Progress" status
    BA->>PH: 📞 Initiate voice call
    PH-->>BA: User answers
```

---

## 3. Voice Conversation & Data Extraction

```mermaid
sequenceDiagram
    participant PH as 📱 User's Phone
    participant BA as 🤖 Bolna AI Agent
    participant WH as 🔗 Webhook (ngrok → Backend)

    BA->>PH: "Hello, this is TMH Hospital.<br/>How can I help you book an appointment?"
    PH->>BA: "I want a cardiology appointment<br/>with Dr. Sharma tomorrow at 3 PM"
    BA->>BA: Extract structured data
    BA->>PH: "Let me confirm: Cardiology appointment<br/>with Dr. Sharma on April 6th at 3 PM.<br/>May I have your name?"
    PH->>BA: "My name is John"
    BA->>PH: "Your appointment has been booked.<br/>Thank you, John. Have a great day!"
    BA->>BA: Call ends → Generate extraction payload

    BA->>WH: POST /api/webhook/bolna<br/>{ "department": "Cardiology",<br/>"doctor_name": "Dr. Sharma",<br/>"date": "2026-04-06",<br/>"time": "15:00",<br/>"patient_name": "John" }
```

---

## 4. Webhook Processing & Appointment Creation

```mermaid
flowchart TD
    A[Bolna Webhook POST arrives] --> B{Parse extracted data}
    B --> C{Doctor specified?}
    C -->|Yes| D[Use specified doctor]
    C -->|No| E[Auto-assign first<br/>available doctor<br/>from department]
    D --> F{Validate time}
    E --> F
    F -->|9AM-8PM| G{Validate date}
    F -->|Outside hours| H[❌ Return error:<br/>Invalid time slot]
    G -->|Future/today| I[Generate Appointment ID<br/>APT-timestamp]
    G -->|Past date| J[❌ Return error:<br/>Date in past]
    I --> K[Store in memory]
    K --> L[✅ Return appointment:<br/>ID, Doctor, Dept,<br/>Date, Time, Status]

    style A fill:#8b5cf6,color:#fff
    style L fill:#059669,color:#fff
    style H fill:#ef4444,color:#fff
    style J fill:#ef4444,color:#fff
```

---

## 5. Frontend Polling & Display

```mermaid
sequenceDiagram
    participant FE as ⚛️ React Frontend
    participant BE as ☕ Spring Boot Backend

    loop Every 5 seconds
        FE->>BE: GET /api/appointments/latest
        alt No appointments yet
            BE-->>FE: 204 No Content
            FE->>FE: Continue polling...
        else Appointment found!
            BE-->>FE: 200 OK<br/>{ "appointmentId": "APT-123",<br/>"doctor": "Dr. Sharma",<br/>"department": "Cardiology",<br/>"date": "2026-04-06",<br/>"time": "15:00",<br/>"patientName": "John",<br/>"status": "confirmed" }
            FE->>FE: Stop polling
            FE->>FE: 🎉 Show Appointment<br/>Confirmation Card
        end
    end
```

---

## 6. Complete End-to-End Flow

```mermaid
graph LR
    A[🖥️ User opens<br/>web app] --> B[📝 Enters phone<br/>number]
    B --> C[🖱️ Clicks Start<br/>Appointment Call]
    C --> D[🔄 Backend calls<br/>Bolna API]
    D --> E[📞 Phone rings,<br/>user answers]
    E --> F[🗣️ AI Agent<br/>conducts conversation]
    F --> G[📋 Data extracted:<br/>dept, doctor,<br/>date, time, name]
    G --> H[📡 Webhook sent<br/>to backend<br/>via ngrok]
    H --> I[⚙️ Backend processes:<br/>validate + assign<br/>+ generate ID]
    I --> J[💾 Appointment<br/>stored in memory]
    J --> K[🔄 Frontend polls<br/>& detects new<br/>appointment]
    K --> L[🎉 Confirmation<br/>card displayed!]

    style A fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    style L fill:#d1fae5,stroke:#059669,color:#064e3b
```

---

## Component Interaction Summary

| Component | Talks To | Protocol | Purpose |
|-----------|----------|----------|---------|
| Frontend → Backend | HTTP REST | `POST /api/start-call` | Trigger a call |
| Backend → Bolna API | HTTPS | `POST https://api.bolna.ai/call` | Initiate voice call |
| Bolna → User Phone | Telephony | Voice call | AI conversation |
| Bolna → Backend | HTTPS (webhook via ngrok) | `POST /api/webhook/bolna` | Send extracted data |
| Frontend → Backend | HTTP REST | `GET /api/appointments/latest` | Poll for results |

---

*Generated for the TMH Hospital Voice AI Booking System project.*
