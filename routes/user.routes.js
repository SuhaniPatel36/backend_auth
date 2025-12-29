import express from "express";
import {
  refreshAccessToken,
  userRegistration,
} from "../controllers/user.controller.js";
import { userLogin } from "../controllers/user.controller.js";
import { isAdmin, requireSignIn } from "../middlewares/auth.middleware.js";
const router = express.Router();

// User Register || POST Method
router.route("/register").post(userRegistration);

// User Login || POST Method
router.post("/login", userLogin);

// Refresh Token
router.post("/refresh-token", refreshAccessToken);

export default router;
