import mongoose from "mongoose";

async function connectionDB(url) {
  try {
    await mongoose.connect(url);
    console.log(`Mongodb Database is Connected`.bgGreen);
  } catch (error) {
    console.log("Mongodb Database is not connected".bgRed);
    process.exit(0);
  }
}

export default connectionDB;
