import express from "express";
import colors from "colors";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
dotenv.config();
const app = express();
const port = process.env.PORT || 1000;
import connectionDB from "./db/dbConfig.js";
import userRoutes from "./routes/user.routes.js";

// Middleware
app.use(morgan());
app.use(cors());
app.use(express.json());

// Route Middleware
app.use("/api/v1/auth", userRoutes);

function start() {
  try {
    connectionDB(process.env.MONGO_URL);
    app.listen(port, () => {
      console.log(`server is run port no. ${port}`.bgBlue.red.bold);
    });
  } catch (error) {
    console.log(error);
  }
}

start();
