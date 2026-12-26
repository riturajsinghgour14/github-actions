import mongoose from "mongoose";
import dns from "dns";

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Database Connection Successful");
  } catch (error) {
    console.log("Database Connection Failed");
    console.log(error.message);
  }
};

export default connectDB;
