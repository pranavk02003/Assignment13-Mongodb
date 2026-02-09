import express from "express";
import Post from "../models/PostModel.js";

const router = express.Router();

// GET all posts
router.get("/getPosts", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

// ADD post
router.post("/addPosts", async (req, res) => {
  const post = new Post(req.body);
  await post.save();
  res.json({ message: "Post added successfully" });
});

// DELETE post
router.delete("/delPosts/:id", async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: "Post deleted successfully" });
});

// UPDATE post
router.patch("/post/:id", async (req, res) => {
  await Post.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Post updated successfully" });
});

export default router;