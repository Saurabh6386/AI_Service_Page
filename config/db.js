const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Data Connection successfully established");
  } catch (error) {
    console.error(error.message);
  }
};

module.exports = connectDB;
