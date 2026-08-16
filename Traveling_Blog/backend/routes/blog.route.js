import express from "express";
import Blog from "../models/blog.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

// Get all blogs - public
router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, blogs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get a single blog - public
router.get("/:id", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    res.status(200).json({ success: true, blog });
  } catch (err) {
    res.status(400).json({ success: false, message: "Blog not found" });
  }
});

// Create a blog - only if logged in
router.post("/", verifyToken, async (req, res) => {
  try {
    const { title, content, image } = req.body;
    if (!title || !content) {
      return res.status(400).json({ success: false, message: "Title and content are required." });
    }
    const blog = new Blog({
      title,
      content,
      image: image || "",
      author: req.userId,
      authorName: req.userName,
    });
    await blog.save();
    res.status(201).json({ success: true, message: "Blog published!", blog });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Delete a blog - only the author can delete their own blog
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    if (blog.author.toString() !== req.userId) {
      return res.status(403).json({ success: false, message: "You can only delete your own blogs." });
    }
    await blog.deleteOne();
    res.status(200).json({ success: true, message: "Blog deleted." });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

export default router;
