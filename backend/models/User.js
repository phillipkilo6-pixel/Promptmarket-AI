import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    username: {
      type: String,
      trim: true,
      default: function () {
        // Auto-create username from email prefix if not provided
        return this.email ? this.email.split("@")[0] : "user";
      },
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// ✅ Ensure unique email index (not username)
userSchema.index({ email: 1 }, { unique: true });

export default mongoose.model("User", userSchema);
