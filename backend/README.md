# Conversify Backend

Express + MongoDB API for email/phone authentication with JWT.

## Setup

1. Use one shared env file at workspace root
  - `cp ../.env.example ../.env`
2. Update `../.env` values (`MONGO_URI`, `JWT_SECRET`, `CLIENT_ORIGIN`)
3. Configure Firebase Admin in `.env` (required for Firebase phone OTP)
  - `FIREBASE_PROJECT_ID`
  - `FIREBASE_CLIENT_EMAIL`
  - `FIREBASE_PRIVATE_KEY` (keep `\\n` escaped in `.env`)
4. Configure SMTP for real email OTP delivery
  - `SMTP_HOST`
  - `SMTP_PORT`
  - `SMTP_SECURE`
  - `SMTP_USER`
  - `SMTP_PASS`
  - `EMAIL_FROM`
5. (Optional legacy mode) For Twilio SMS OTP delivery, configure Twilio in `.env`
  - `TWILIO_ACCOUNT_SID`
  - `TWILIO_AUTH_TOKEN`
  - `TWILIO_PHONE_NUMBER` (Twilio sender number)
  - `TWILIO_VERIFY_SERVICE_SID` (recommended for OTP with Twilio Verify)
  - `ALLOW_DEV_OTP=false` for real OTP-only mode
6. For WhatsApp real chat integration (Meta WhatsApp Business API), configure:
  - `WHATSAPP_ACCESS_TOKEN`
  - `WHATSAPP_PHONE_NUMBER_ID`
  - `WHATSAPP_VERIFY_TOKEN`
  - `WHATSAPP_API_VERSION` (default `v21.0`)
7. Install dependencies
   - `npm install`
8. Run in dev
   - `npm run dev`

## API

- `GET /api/health`
- `POST /api/auth/send-otp`
  - body: `{ "countryCode": "+91", "phoneNumber": "9876543210" }`
- `POST /api/auth/verify-otp`
  - body: `{ "countryCode": "+91", "phoneNumber": "9876543210", "otpCode": "123456" }`
- `POST /api/auth/firebase-verify`
  - body: `{ "idToken": "<firebase-id-token>", "countryCode": "+91", "phoneNumber": "9876543210" }`
- `POST /api/auth/email/send-signup-otp`
  - body: `{ "fullName": "Kirpal Singh", "email": "you@example.com", "password": "secret123" }`
- `POST /api/auth/email/verify-signup-otp`
  - body: `{ "email": "you@example.com", "otpCode": "123456" }`
- `POST /api/auth/email/login`
  - body: `{ "email": "you@example.com", "password": "secret123" }`
- `GET /api/auth/me`
  - header: `Authorization: Bearer <token>`

### WhatsApp API (official Business API)

- `GET /api/whatsapp/webhook`
  - webhook verification endpoint for Meta
- `POST /api/whatsapp/webhook`
  - inbound message + status webhook receiver from Meta
- `GET /api/whatsapp/conversations`
  - header: `Authorization: Bearer <token>`
- `GET /api/whatsapp/messages/:phoneNumber`
  - header: `Authorization: Bearer <token>`
- `POST /api/whatsapp/messages/send`
  - header: `Authorization: Bearer <token>`
  - body: `{ "toPhone": "919357621721", "text": "Hello from Conversify" }`

`send-otp` returns success only when SMS is actually sent.
Use `ALLOW_DEV_OTP=true` only for local testing to receive `devOtp` in API response.

Note: this integration uses official WhatsApp Business API webhooks/messages. It does not read private chat data from the WhatsApp consumer app.
