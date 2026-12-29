const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
    },
    age: {
      type: Number,
      required: [true, "Student age is required"],
      min: [1, "Age must be at least 1"],
    },
    course: {
      type: String,
      default: "CSE",
      trim: true,
    },
    rollNumber: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
    },
  },
  {
    timestamps: true,
    collection: "students",
  }
);

module.exports = mongoose.model("Student", studentSchema);
