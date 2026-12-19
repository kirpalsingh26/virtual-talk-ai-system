# Data Flow Diagram (DFD) - Context Diagram (Level 0)

## DFD Level 0: Context Diagram

```mermaid
graph LR
    User["👤 User/Client"]
    Admin["👨‍💼 Admin"]
    
    subgraph System["🎯 Virtual Talk AI System"]
        SYS["Process: 0<br/>Virtual Talk<br/>AI Platform"]
    end
    
    ExtUser["📱 External Users<br/>WhatsApp, SMS"]
    EmailProvider["📧 Email Service"]
    SMSProvider["📞 SMS Provider<br/>Twilio"]
    CloudStorage["☁️ Cloud Storage<br/>Firebase"]
    
    User -->|User Input, Requests| System
    System -->|Response, Data| User
    Admin -->|Admin Commands| System
    System -->|Admin Feedback| Admin
    ExtUser -->|WhatsApp Messages| System
    System -->|WhatsApp Responses| ExtUser
    EmailProvider -->|Send Emails| User
    System -->|Email Requests| EmailProvider
    SMSProvider -->|Send SMS| User
    System -->|SMS Requests| SMSProvider
    CloudStorage -->|Store/Retrieve Media| System
    System -->|Media Files| CloudStorage
    
    style System fill:#fff9c4,stroke:#f57f17,stroke-width:3px
    style User fill:#c8e6c9
    style Admin fill:#c8e6c9
    style ExtUser fill:#ffccbc
    style EmailProvider fill:#f8bbd0
    style SMSProvider fill:#f8bbd0
    style CloudStorage fill:#d1c4e9
```

### Level 0 Description

The system accepts user inputs through the web interface, processes them, and sends responses back to users. It also integrates with external services for communication (Email, SMS, WhatsApp) and cloud storage for media management.

---

## DFD Level 1: Main Processes

```mermaid
graph TB
    User["👤 End User"]
    ExtSys["🌐 External<br/>Systems"]
    DB[(💾 Database)]
    
    subgraph Auth["1️⃣ Authentication Process"]
        A1["1.1: User Registration<br/>& OTP Verification"]
        A2["1.2: Login & Token<br/>Generation"]
        A3["1.3: Token Validation<br/>& Refresh"]
    end
    
    subgraph Social["2️⃣ Social Features"]
        S1["2.1: Post Management<br/>Create/Edit/Delete"]
        S2["2.2: Comment & Like<br/>Management"]
        S3["2.3: Story & Highlight<br/>Management"]
        S4["2.4: Follow/Unfollow<br/>Users"]
    end
    
    subgraph Feed["3️⃣ Feed & Discovery"]
        F1["3.1: Generate Feed<br/>Infinite Scroll"]
        F2["3.2: Search Users<br/>& Posts"]
        F3["3.3: Explore Content"]
    end
    
    subgraph Chat["4️⃣ Chat & Messaging"]
        C1["4.1: Send/Receive<br/>Messages"]
        C2["4.2: Chat History<br/>Retrieval"]
        C3["4.3: Real-time<br/>Socket Events"]
    end
    
    subgraph Notify["5️⃣ Notifications"]
        N1["5.1: Generate<br/>Notifications"]
        N2["5.2: Push Notifications<br/>to User"]
        N3["5.3: Notification<br/>History"]
    end
    
    subgraph WhatsApp["6️⃣ WhatsApp Integration"]
        W1["6.1: Receive<br/>WhatsApp Messages"]
        W2["6.2: Process & Store<br/>Messages"]
        W3["6.3: Send WhatsApp<br/>Responses"]
    end
    
    subgraph User_M["7️⃣ User Management"]
        U1["7.1: Profile<br/>Management"]
        U2["7.2: Settings<br/>& Preferences"]
        U3["7.3: Security<br/>Settings"]
    end

    User -->|1. Auth Request| A1
    A1 -->|Email/SMS OTP| ExtSys
    A1 -->|Store User| DB
    A1 -->|2. Token| User
    
    User -->|3. Social Actions| S1
    S1 -->|Store Post| DB
    S1 -->|2. Post Data| User
    
    User -->|4. Comment/Like| S2
    S2 -->|Store Interaction| DB
    
    User -->|5. Create Story| S3
    S3 -->|Store Story| DB
    S3 -->|Media| ExtSys
    
    User -->|6. Follow User| S4
    S4 -->|Store Relationship| DB
    
    User -->|7. Request Feed| F1
    F1 -->|Query Posts| DB
    F1 -->|Feed Data| User
    
    User -->|8. Search| F2
    F2 -->|Query| DB
    F2 -->|Results| User
    
    User -->|9. Chat| C1
    C1 -->|WebSocket Event| C3
    C3 -->|Broadcast| User
    C1 -->|Store Message| DB
    
    User -->|10. Check Notifications| N1
    N1 -->|Query Events| DB
    N1 -->|Notifications| User
    
    ExtSys -->|11. WhatsApp Message| W1
    W1 -->|Store Message| DB
    W1 -->|Process| W2
    W2 -->|Response| W3
    W3 -->|WhatsApp API| ExtSys
    
    User -->|12. Profile Update| U1
    U1 -->|Update User| DB
    U1 -->|Confirmation| User
    
    style User fill:#c8e6c9,stroke:#558b2f,stroke-width:2px
    style ExtSys fill:#ffccbc,stroke:#e65100,stroke-width:2px
    style DB fill:#d1c4e9,stroke:#512da8,stroke-width:2px
    style Auth fill:#fff9c4
    style Social fill:#b3e5fc
    style Feed fill:#f8bbd0
    style Chat fill:#c8e6c9
    style Notify fill:#ffccbc
    style WhatsApp fill:#f1f8e9
    style User_M fill:#ede7f6
```

### Level 1 Processes Description

| Process | Description | Data Stores |
|---------|-------------|-------------|
| **1: Authentication** | User registration, OTP verification, JWT token generation and validation | User, EmailOtp, OtpCode, RefreshToken |
| **2: Social Features** | Create/manage posts, comments, stories, highlights, and follow relationships | Post, Comment, Story, Highlight, Follow |
| **3: Feed & Discovery** | Generate personalized feeds, search functionality, explore trending content | Post, Comment, User, Follow |
| **4: Chat & Messaging** | Real-time message exchange, conversation history, WebSocket events | Message, Conversation |
| **5: Notifications** | Generate and push notifications, notification history tracking | Notification |
| **6: WhatsApp Integration** | Receive WhatsApp messages, process and respond via WhatsApp API | WhatsAppMessage |
| **7: User Management** | Profile updates, settings, security preferences | User |

---

## Data Flow Specifications

### Authentication Flow
```
User → [Email/Phone] → OTP Generation → SMS/Email Provider → User
User → [OTP] → Verification → JWT Token → Database → User
```

### Real-time Chat Flow
```
User A → [Message] → Socket.io → Backend Processing → Database
Backend → [Event] → Socket.io → User B (Real-time Notification)
```

### Post Creation Flow
```
User → [Post Data + Image] → Backend Validation → Firebase Storage
Backend → [Image URL] → Database (Post Record) → Feed System
Feed → [To Following Users] → Real-time Notification
```

### WhatsApp Integration Flow
```
WhatsApp API → [Webhook] → Backend Processing → Database
Database → [Message Analysis] → Response Generation
Response → [WhatsApp API] → WhatsApp Message to User
```

