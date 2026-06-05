const express = require('express');
const { createOtp, verifyOtp, sendOtp } = require('../services/otpService');

const router = express.Router();

router.post('/request-otp', (req, res) => {
  const { identifier } = req.body;

  if (!identifier || typeof identifier !== 'string') {
    return res.status(400).json({ error: 'Identifier is required and must be a string.' });
  }

  const otp = createOtp(identifier.trim());
  sendOtp(identifier.trim(), otp);

  res.json({ message: 'OTP generated and sent successfully.' });
});

router.post('/verify-otp', (req, res) => {
  const { identifier, otp } = req.body;

  if (!identifier || typeof identifier !== 'string' || !otp || typeof otp !== 'string') {
    return res.status(400).json({ error: 'Identifier and otp are required as strings.' });
  }

  const result = verifyOtp(identifier.trim(), otp.trim());

  if (result.success) {
    return res.json({ message: 'OTP verified successfully.' });
  }

  return res.status(400).json({ error: result.error });
});

module.exports = router;
