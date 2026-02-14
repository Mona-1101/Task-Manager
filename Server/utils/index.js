import mongoose from "mongoose";

const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("DB Connection Established!");
  } catch (error) {
    console.log("DB Connection error", error);
  }
};

export default dbConnection;
