import express from "express";
import connectDB from "./config/db";
import dotenv from "dotenv";
import User from "./models/user";
import Admin from "./models/admin";

import mongoose from "mongoose";
import cors from "cors";
import userRoutes from "./routes/user";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:8080", credentials: true }));

// Connect DB
connectDB();
app.use("/api/users", userRoutes); // now available at http://localhost:8080/api/users/register
const PORT = process.env.PORT || 8080;

mongoose.connect(process.env.MONGO_URI!)
  .then(() => {
    console.log("✅ MongoDB Atlas connected successfully");
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));

app.get("/", (req, res) => {
  res.send("API connected to MongoDB Atlas 🚀");
});

// ---------------- USER ROUTES ----------------


// Get All Users
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// ---------------- ADMIN ROUTES ----------------

// Create Admin
app.post("/api/admins", async (req, res) => {
  try {
    const admin = new Admin(req.body);
    await admin.save();
    res.status(201).json(admin);
  } catch (error) {
    res.status(500).json({ error: "Failed to create admin" });
  }
});

// Get All Admins
app.get("/api/admins", async (req, res) => {
  try {
    const admins = await Admin.find();
    res.json(admins);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch admins" });
  }
});

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
