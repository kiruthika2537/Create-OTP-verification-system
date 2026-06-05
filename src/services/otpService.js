const otpStore = new Map();
const OTP_LENGTH = 6;
const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes

function generateOtp(length = OTP_LENGTH) {
  let otp = '';
  for (let i = 0; i < length; i += 1) {
    otp += Math.floor(Math.random() * 10);
  }
  return otp;
}

function createOtp(identifier) {
  const otp = generateOtp();
  const expiresAt = Date.now() + OTP_TTL_MS;

  otpStore.set(identifier, { code: otp, expiresAt });

  return otp;
}

function verifyOtp(identifier, code) {
  const record = otpStore.get(identifier);

  if (!record) {
    return { success: false, error: 'OTP not found. Request a new code.' };
  }

  if (Date.now() > record.expiresAt) {
    otpStore.delete(identifier);
    return { success: false, error: 'OTP has expired. Request a new code.' };
  }

  if (record.code !== code) {
    return { success: false, error: 'Invalid OTP code.' };
  }

  otpStore.delete(identifier);
  return { success: true };
}

function sendOtp(identifier, otp) {
  console.log(`Sending OTP to ${identifier}: ${otp}`);
  // Replace this with an email/SMS provider integration in production.
}

module.exports = {
  createOtp,
  verifyOtp,
  sendOtp,
};
