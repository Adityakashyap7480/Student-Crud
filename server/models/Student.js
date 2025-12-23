const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phone: {
    type: Number,
    required: true,
    unique: true,
  },
  class: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,  
  },
});

module.exports = mongoose.model("Student", studentSchema);
