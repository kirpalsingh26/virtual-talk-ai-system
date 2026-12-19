# Virtual Talk AI System - Architecture Diagrams

## 1. System Architecture Diagram

```mermaid
graph TB
    subgraph Client["🖥️ Client Layer"]
        Web["Web Browser<br/>React + Vite<br/>TypeScript/JSX"]
        Mobile["Mobile Browser<br/>Responsive UI"]
    end

    subgraph Frontend["📱 Frontend Application<br/>Port: 5173"]
        Pages["Pages<br/>Home, Login, Profile,<br/>Social, Chat, Notifications<br/>etc"]
        Components["Components<br/>Auth, Chat, Layout<br/>Common, Sections"]
        Hooks["Custom Hooks<br/>useDebounce, useInfiniteFeed"]
        Lib["Client Libraries<br/>API, Firebase, SocketIO"]
    end

    subgraph Backend["🔧 Backend Application<br/>Port: 5001"]
        Express["Express.js Server<br/>REST API + WebSocket"]
        Auth["Auth Module<br/>JWT, OTP, Sessions"]
        Controllers["Controllers<br/>Auth, Chat, Post,<br/>Feed, Comment,<br/>Story, etc"]
        Middleware["Middleware<br/>Auth, CORS, Rate Limit<br/>Helmet, Morgan"]
        Routes["Routes<br/>RESTful API Endpoints"]
        SocketHub["Socket.io Hub<br/>Real-time Events"]
    end

    subgraph Models["📊 Data Models"]
        User["User"]
        Post["Post"]
        Comment["Comment"]
        Message["Message"]
        Conversation["Conversation"]
        Story["Story"]
        Notification["Notification"]
        Follow["Follow"]
        Highlight["Highlight"]
        EmailOtp["EmailOtp"]
        OtpCode["OtpCode"]
        RefreshToken["RefreshToken"]
        WhatsAppMsg["WhatsAppMessage"]
    end

    subgraph Database["💾 Database Layer"]
        MongoDB["MongoDB Atlas<br/>Cloud Database<br/>cluster0.cukozkc"]
    end

    subgraph ExternalServices["🌐 External Services"]
        Firebase["Firebase<br/>Authentication &<br/>Cloud Storage"]
        Twilio["Twilio<br/>SMS & Voice<br/>Verification"]
        Nodemailer["Nodemailer<br/>Email Service"]
        WhatsApp["WhatsApp Business<br/>API"]
    end

    subgraph RealTime["⚡ Real-time Communication"]
        WebSocket["WebSocket<br/>Socket.io<br/>Events & Notifications"]
    end

    Client -->|HTTP/HTTPS| Frontend
    Frontend -->|REST API + WebSocket| Backend
    Backend -->|HTTP| Routes
    Routes -->|Process Requests| Controllers
    Controllers -->|Access/Modify| Models
    Models -->|Query/Store| MongoDB
    Backend -->|JWT Authentication| Auth
    Backend -->|Middleware| Middleware
    Backend -->|Real-time Events| SocketHub
    SocketHub -->|WebSocket Events| Frontend
    Backend -->|API Calls| Firebase
    Backend -->|API Calls| Twilio
    Backend -->|SMTP| Nodemailer
    Backend -->|API Calls| WhatsApp
    Frontend -->|Real-time Events| WebSocket

    style Client fill:#e1f5ff
    style Frontend fill:#c8e6c9
    style Backend fill:#fff9c4
    style Models fill:#f8bbd0
    style Database fill:#d1c4e9
    style ExternalServices fill:#ffccbc
    style RealTime fill:#b3e5fc
```

## 2. System Components Overview

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Frontend** | React 19, Vite, TailwindCSS | User interface & client-side logic |
| **Backend** | Node.js, Express.js | REST API, business logic, real-time features |
| **Database** | MongoDB Atlas | Primary data storage |
| **Authentication** | JWT + Firebase | User identity management |
| **Real-time** | Socket.io | Live chat, notifications, updates |
| **Communication** | Twilio, Nodemailer, WhatsApp API | SMS, Email, WhatsApp messaging |
| **Storage** | Firebase Cloud Storage | Media storage (images, videos) |

## 3. Key Features
- **User Authentication**: Phone OTP, Email verification, JWT tokens
- **Social Features**: Posts, Comments, Stories, Highlights, Follow
- **Messaging**: Real-time chat via Socket.io
- **Notifications**: Real-time notifications system
- **Third-party Integration**: WhatsApp, SMS, Email
- **Multi-platform**: Web responsive design with mobile support

