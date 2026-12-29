const mongoose = require("mongoose");
const Student = require("../models/Student");

function ensureValidObjectId(id, res) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400).json({ error: "Invalid student ID format" });
    return false;
  }
  return true;
}

async function createStudent(req, res, next) {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    next(err);
  }
}

async function getAllStudents(req, res, next) {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json(students);
  } catch (err) {
    next(err);
  }
}

async function getStudentById(req, res, next) {
  if (!ensureValidObjectId(req.params.id, res)) return;
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.status(200).json(student);
  } catch (err) {
    next(err);
  }
}

async function updateStudentById(req, res, next) {
  if (!ensureValidObjectId(req.params.id, res)) return;
  try {
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
}

async function deleteStudentById(req, res, next) {
  if (!ensureValidObjectId(req.params.id, res)) return;
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.status(200).json({ message: "Student deleted successfully", deleted });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudentById,
  deleteStudentById,
};
