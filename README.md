# Express Email Service

A production-ready robust API to handle email delivery using Nodemailer and Express, suitable for local development using MailHog.

## Features
- Complete Modular/MVC structure.
- Local email testing with MailHog.
- Validation of incoming payloads (Joi).
- Retry logic on failure (up to 2 retries).
- Default HTML email wrapper with dynamic templating support.
- Centralized custom logger utility.
- BullMQ-ready architecture for background queue processing.

## Running MailHog (Local Email Server Setup)

Since you are running Docker locally, ensure MailHog is up:

```bash
docker run -d -p 1025:1025 -p 8025:8025 mailhog/mailhog
```

- **SMTP Server:** `localhost:1025`
- **MailHog UI Web Server:** http://localhost:8025 (Open to see emails captured!)

## Installation

1. Copy the `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the application:
   ```bash
   npm start
   ```

   For development watch mode:
   ```bash
   npm run dev
   ```

## Usage

### 1. Send an Email
Endpoint: `POST /api/email/send`

**Request Body**
```json
{
  "to": "recipient@example.com",
  "subject": "Test Email",
  "text": "Hello from MailHog"
}
```

**cURL Example**
```bash
curl -X POST http://localhost:3000/api/email/send \
-H "Content-Type: application/json" \
-d '{"to": "test@example.com", "subject": "Hello World", "text": "This is a basic test msg."}'
```
