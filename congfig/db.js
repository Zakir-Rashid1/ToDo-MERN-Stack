import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URL);
    console.log(`Connected to MongoDB ${mongoose.connection.host}`)
  } catch (error) {
    console.log(`MongoDB connection faliled: ${error}`);
  }
};


export default connectDB;