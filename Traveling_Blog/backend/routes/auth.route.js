import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import bcrypt from "bcryptjs";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

// Signup route - creates user & logs them in with httpOnly cookie
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ success: false, message: "User already has an account. Please login." });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();

    const token = jwt.sign({ id: user._id, name: user.name }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    const { password: pw, ...userWithoutPassword } = user._doc;

    res
      .status(201)
      .cookie("access_token", token, COOKIE_OPTIONS)
      .json({ success: true, message: "Signup successful!", user: userWithoutPassword });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Login route - issues a JWT in an httpOnly cookie
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ success: false, message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, name: user.name }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    const { password: pw, ...userWithoutPassword } = user._doc;

    res
      .status(200)
      .cookie("access_token", token, COOKIE_OPTIONS)
      .json({ success: true, message: "Login successful", user: userWithoutPassword });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Logout route - clears the auth cookie
router.post("/logout", (req, res) => {
  res
    .clearCookie("access_token", { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" })
    .status(200)
    .json({ success: true, message: "Logged out successfully." });
});

// Check current session - used on app load to restore login state
router.get("/me", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.status(200).json({ success: true, user });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

export default router;
