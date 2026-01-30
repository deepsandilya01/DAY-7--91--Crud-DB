// database me save krvane ke liye

const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  title: String,
  description: String,
});

// data ko kis formate me store krna hai it is called schema

// notes collection ka name hai jiske ander data rkhte hai
// model ke bager node na create or update na delete
const noteModel = mongoose.model("notes", noteSchema);

module.exports = noteModel;
