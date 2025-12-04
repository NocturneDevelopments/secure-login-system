# 🔐 Secure Login System by NocturneDevelopments

A **banking‑grade secure login system** built with Node.js, Express, and MongoDB.  
Features include **MFA via OTP, JWT authentication, refresh tokens in secure cookies, CSRF protection, rate limiting, audit logging, and RBAC**.

---

## 🚀 Features
- **User Registration & Login**
- **Multi‑Factor Authentication (MFA)** with email OTP
- **JWT Access Tokens** (short‑lived)
- **Refresh Tokens** stored in secure HTTP‑only cookies
- **Logout Handling** with token invalidation
- **Role‑Based Access Control (RBAC)** for admin/user/guest
- **Rate Limiting** to block brute force attacks
- **Audit Logging** with Winston
- **CSRF Protection** using `csurf`
- **Helmet Security Headers**

---

## 📦 Tech Stack
- **Backend:** Node.js, Express
- **Database:** MongoDB (Mongoose)
- **Security:** bcrypt, JWT, csurf, helmet, express‑rate‑limit, winston
- **Email:** Nodemailer (for OTP delivery)

---

📘 Final Notes (Demo vs Production)
This project is designed as a secure demo of banking‑grade login features. For production use, consider the following adjustments:

**OTP & Refresh Token Storage**

Demo: Stored in memory (otpStore, refreshTokens).

Production: Use a persistent store (Redis, database) for scalability and resilience.

**Email Delivery**

Demo: Uses basic Nodemailer with service + credentials in .env.

Production: Use a dedicated transactional email provider (SendGrid, SES, Postmark) with domain authentication.

**Validation**

Demo: Minimal input checks.

Production: Add robust validation (e.g., express-validator) for email, password strength, and payloads.

**Error Handling**

Demo: Centralized error handler with basic JSON responses.

Production: Add structured error codes, logging, and monitoring integration (e.g., Sentry).

**Logging**

Demo: Winston writes to local files (logs/error.log, logs/combined.log).

Production: Stream logs to a centralized service (ELK stack, Datadog, CloudWatch).

**Security**

Demo: JWT secret and email credentials stored in .env.

Production: Use a secrets manager (AWS Secrets Manager, Vault) and enforce HTTPS for secure cookies.

**Deployment**

Demo: Runs locally with npm start.

Production: Deploy behind a reverse proxy (NGINX), enable HTTPS, and configure monitoring on /health.

---

## ⚙️ Installation

```bash
# Clone repo
git clone https://github.com/NocturneDevelopments/secure-login-system.git

# Install dependencies
npm install

# Start server
npm run start
