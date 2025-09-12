import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true, // 🚨 ensures no duplicate emails
      lowercase: true,
      trim: true,
    },
    phoneNumber: {
      type: String,
      required: true,
      unique: true, // 🚨 ensures no duplicate phone numbers
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    state: String,
    district: String,
    village: String,
    pincode: String,
    farmSize: String,
    farmExperience: String,
    preferences: [String],
    termsAccepted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);
export default User;
