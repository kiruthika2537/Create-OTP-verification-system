# OTP Verification System

This project implements a basic OTP verification system using Node.js and Express.

## Features

- Request an OTP for an identifier (email or phone number)
- Verify the OTP code within a 5-minute window
- Simple demo frontend at `/`
- Mock sending by logging OTP values to the server console

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. Open the demo:
   ```
   http://localhost:4000
   ```

## API Endpoints

- `POST /api/request-otp`
  - Body: `{ "identifier": "email@example.com" }`

- `POST /api/verify-otp`
  - Body: `{ "identifier": "email@example.com", "otp": "123456" }`

## Notes

- This implementation uses in-memory storage and is intended for demo/testing only.
- Replace the `sendOtp` function in `src/services/otpService.js` with a real email/SMS provider for production use.
