import express from "express";
import User from "../models/user.js";

const router = express.Router();

// Get all users (for admin/testing)
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
