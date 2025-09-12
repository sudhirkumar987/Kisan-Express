import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user"; // import only the default export

const router = Router();

// POST /api/users/register
router.post("/register", async (req, res) => {
  try {
    const {
      role,
      adminId,
      firstName,
      lastName,
      email,
      phoneNumber,
      password,
      location,
      farmSize,
      crops,
      farmingExperience,
      language,
      acceptTerms,
    } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const user = new User({
      role,
      adminId: role === "admin" ? adminId : undefined,
      firstName,
      lastName,
      email,
      phoneNumber,
      password: hashedPassword,
      location,
      farmSize: role === "farmer" ? farmSize : undefined,
      crops: role === "farmer" ? crops : [],
      farmingExperience: role === "farmer" ? farmingExperience : undefined,
      language,
      acceptTerms,
    });

    await user.save();

    // ✅ Generate JWT with correct payload
    const token = jwt.sign(
      { id: user._id.toString(), role: (user as any).role },
      process.env.JWT_SECRET as string,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        role: (user as any).role,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phoneNumber: (user as any).phoneNumber ?? (user as any).phone,
      },
      token,
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
