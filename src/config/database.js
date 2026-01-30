// mongodb setup
const mongoose = require("mongoose");

function connectToDb() {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("✅ Connected to MongoDB");
    })
    .catch((error) => {
      console.error("❌ MongoDB connection failed");
      console.error(error.message);
      process.exit(1);
    });
}

module.exports = connectToDb;
