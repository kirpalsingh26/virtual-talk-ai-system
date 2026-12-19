# Detailed System Architecture & Data Dictionary

## System Architecture Layers

### 1. **Presentation Layer (Frontend)**
- **Technology**: React 19, Vite, TailwindCSS
- **Port**: 5173
- **Components**:
  - Authentication Pages (Login, Signup, OTP verification)
  - Social Features (Posts, Comments, Stories, Highlights)
  - Messaging Interface (Chat UI, Conversations)
  - User Profile & Settings
  - Notifications Center
  - WhatsApp Chat Integration
  - Feed & Explore Pages

### 2. **API Layer (Backend)**
- **Technology**: Node.js, Express.js, Socket.io
- **Port**: 5001
- **Security**: 
  - Helmet.js (HTTP headers security)
  - CORS (Cross-Origin Resource Sharing)
  - Rate Limiting (300 requests per 15 minutes)
  - Morgan (Request logging)

### 3. **Business Logic Layer**
- **Controllers**: Process business logic for each feature
  - Auth Controller
  - Chat Controller
  - Post Controller
  - Feed Controller
  - Comment Controller
  - Story Controller
  - Notification Controller
  - Search Controller
  - WhatsApp Controller
  - Social User Controller
  - Invite Controller

### 4. **Data Access Layer**
- **ODM**: Mongoose (MongoDB Object Data Modeling)
- **Models**: 13 data models for different entities

### 5. **Database Layer**
- **MongoDB Atlas** (Cloud)
- **Connection**: Cluster0.cukozkc.mongodb.net
- **Collections**: User, Post, Comment, Message, etc.

---

## API Endpoints Structure

```
/api/auth           - Authentication & OTP management
/api/chat           - Chat messages & conversations
/api/post           - Post creation, editing, deletion
/api/feed           - Feed generation & retrieval
/api/comment        - Comment operations
/api/story          - Story management
/api/notification   - Notification handling
/api/search         - Global search functionality
/api/social-user    - User profile & social features
/api/invite         - Invitation system
/api/whatsapp       - WhatsApp webhook & responses
```

---

## Data Models & Relationships

### Core Data Models

| Model | Purpose | Key Fields |
|-------|---------|-----------|
| **User** | User accounts & profiles | id, email, phone, username, password_hash, profile_pic, bio, created_at |
| **Post** | User posts/feeds | id, userId, content, images, likes_count, created_at |
| **Comment** | Post comments | id, postId, userId, content, created_at |
| **Message** | Chat messages | id, conversationId, senderId, content, timestamp |
| **Conversation** | Chat conversations | id, participantIds, lastMessage, created_at |
| **Story** | Ephemeral stories | id, userId, media, expiresAt, created_at |
| **Highlight** | Story highlights | id, userId, storyIds, title, created_at |
| **Notification** | User notifications | id, userId, type, content, read, created_at |
| **Follow** | User relationships | id, followerId, followingId, created_at |
| **EmailOtp** | Email OTP records | id, email, otp_code, expires_at |
| **OtpCode** | Phone OTP records | id, phone, otp_code, expires_at |
| **RefreshToken** | JWT refresh tokens | id, userId, token, expires_at |
| **WhatsAppMessage** | WhatsApp messages | id, phoneNumber, message, timestamp |

---

## External Service Integrations

### 1. **Firebase**
- **Purpose**: Authentication & Cloud Storage
- **Functions**:
  - User authentication
  - Image/video storage
  - File hosting

### 2. **Twilio**
- **Purpose**: SMS & Phone verification
- **Functions**:
  - OTP delivery via SMS
  - Phone number verification
  - Account SID: AC05b748e94b19f26f79497ebf58df2596

### 3. **Nodemailer**
- **Purpose**: Email communication
- **Functions**:
  - OTP delivery via email
  - Password reset emails
  - Notification emails

### 4. **WhatsApp Business API**
- **Purpose**: WhatsApp messaging integration
- **Functions**:
  - Receive WhatsApp messages
  - Send WhatsApp responses
  - Webhook for incoming messages

---

## Real-Time Communication

### WebSocket Events (Socket.io)

```javascript
// Client → Server Events
'send-message'          // Send a chat message
'typing'                // User is typing
'read-message'          // Message read receipt
'online-status'         // User online/offline status
'disconnect'            // User disconnects

// Server → Client Events
'new-message'           // Receive new message
'user-typing'           // Someone is typing
'message-read'          // Message read by recipient
'user-online'           // User came online
'user-offline'          // User went offline
'notification'          // New notification
```

---

## Security Measures

1. **Authentication**: JWT with refresh tokens
2. **Encryption**: bcryptjs for password hashing
3. **Headers**: Helmet.js for HTTP headers security
4. **CORS**: Restricted to allowed origins
5. **Rate Limiting**: 300 requests per 15 minutes
6. **Input Validation**: Express validation middleware
7. **HTTPS**: Required in production
8. **OTP**: Time-limited OTP codes (expires in 1-5 minutes)

---

## Data Flow Specifications

### User Registration Flow
```
1. User enters email/phone
2. System generates OTP
3. OTP sent via SMS/Email (Twilio/Nodemailer)
4. User verifies OTP
5. User creates password
6. User record stored in MongoDB
7. JWT token generated
8. User logged in & redirected
```

### Post Creation Flow
```
1. User creates post with text/images
2. Images uploaded to Firebase Storage
3. Post record created with image URLs
4. Notification sent to followers
5. Post added to feed
6. Real-time update via Socket.io
```

### Real-time Chat Flow
```
1. User A sends message via WebSocket
2. Message stored in MongoDB
3. Socket.io broadcasts to User B
4. User B receives real-time notification
5. Message marked as delivered
6. Read receipt sent when User B reads
```

### WhatsApp Integration Flow
```
1. User sends message on WhatsApp
2. Webhook receives message
3. Backend processes message
4. Response generated
5. WhatsApp API sends response
6. Message stored in database
```

---

## Environment Variables

```env
PORT=5001                           # Backend port
MONGO_URI=mongodb+srv://...         # MongoDB connection string
JWT_SECRET=...                      # JWT signing secret
CLIENT_ORIGIN=http://localhost:5173 # Frontend origin
NODE_ENV=development                # Environment
OTP_EXPIRES_MINUTES=1               # OTP validity period
TWILIO_ACCOUNT_SID=...              # Twilio account
TWILIO_AUTH_TOKEN=...               # Twilio token
TWILIO_PHONE_NUMBER=...             # Twilio phone
FIREBASE_PROJECT_ID=...             # Firebase project
WHATSAPP_ACCESS_TOKEN=...           # WhatsApp API token
WHATSAPP_PHONE_NUMBER_ID=...        # WhatsApp business account
```

---

## Performance Considerations

1. **Pagination**: Feed uses infinite scroll with pagination
2. **Caching**: User sessions cached in JWT tokens
3. **Real-time**: WebSocket for instant updates
4. **Indexing**: MongoDB indexes on frequently queried fields
5. **Rate Limiting**: Prevents API abuse
6. **CDN**: Firebase CDN for media storage

---

## Scalability Strategies

1. **Horizontal Scaling**: Load balancer for multiple backend instances
2. **Database**: MongoDB Atlas auto-scaling
3. **WebSocket**: Socket.io with Redis adapter for multiple servers
4. **CDN**: Firebase handles media distribution
5. **Microservices**: Can be split into separate services per feature

