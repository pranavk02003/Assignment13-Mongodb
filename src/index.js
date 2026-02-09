import express from "express";
import dotenv from "dotenv";
import connectDB from "./db.js";
import postRoutes from "./routes/postRoutes.js";

dotenv.config();

const app = express();

// middleware
app.use(express.json());

// connect to DB FIRST
connectDB();

// routes
app.use("/", postRoutes);

// start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});