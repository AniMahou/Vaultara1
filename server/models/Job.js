// models/Job.js
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  title: String,
  company: String,
  location: String,
  type: String,       // e.g., Full-time, Part-time, Internship
  salary: String,
  status: String,     // Available / Not Available / Urgent
  description: String,
  requirements: String
});

module.exports = mongoose.model("Job", jobSchema);
