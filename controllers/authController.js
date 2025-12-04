const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const nodemailer = require('nodemailer');

let otpStore = {}; // temporary store for OTPs (use Redis/DB in production)
const refreshTokens = {}; // temporary store for refresh tokens (use Redis/DB in production)

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

function generateTokens(user) {
  const accessToken = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );

  const refreshToken = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  refreshTokens[refreshToken] = user._id;
  return { accessToken, refreshToken };
}

// REGISTER
exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: "✅ User registered successfully" });
  } catch (err) {
    res.status(400).json({ error: "❌ Registration failed", details: err.message });
  }
};

// LOGIN (step 1: password check + send OTP)
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "❌ User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: "❌ Invalid credentials" });

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore[email] = otp;

    // Send OTP via email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your Secure Login OTP",
      text: `Your OTP is: ${otp}`
    });

    res.json({ message: "📧 OTP sent to your email" });
  } catch (err) {
    res.status(400).json({ error: "❌ Login failed", details: err.message });
  }
};

// VERIFY OTP (step 2: issue JWT + refresh token cookie)
exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (otpStore[email] !== otp) {
      return res.status(401).json({ error: "❌ Invalid OTP" });
    }

    const user = await User.findOne({ email });
    const { accessToken, refreshToken } = generateTokens(user);

    delete otpStore[email];

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.json({ message: "✅ Login successful", accessToken });
  } catch (err) {
    res.status(400).json({ error: "❌ OTP verification failed", details: err.message });
  }
};

// REFRESH TOKEN
exports.refreshToken = (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token || !refreshTokens[token]) {
    return res.status(403).json({ error: "❌ Refresh token invalid" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const accessToken = jwt.sign(
      { id: decoded.id, role: decoded.role },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );
    res.json({ accessToken });
  } catch (err) {
    res.status(403).json({ error: "❌ Refresh failed", details: err.message });
  }
};

// LOGOUT
exports.logout = (req, res) => {
  const token = req.cookies.refreshToken;
  if (refreshTokens[token]) {
    delete refreshTokens[token];
  }
  res.clearCookie("refreshToken");
  res.json({ message: "✅ Logged out successfully" });
};
