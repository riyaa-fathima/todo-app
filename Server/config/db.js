const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/todo-app");
    console.log("mongodb connected successfulyy");
  } catch (error) {
    console.error("connection failed",error.message);  
  }
};
module.exports = connectDB;
