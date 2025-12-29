import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";

export const requireSignIn = (req, res, next) => {
  try {
    let decode = jwt.verify(req.headers.authorization, process.env.JWT_SECRET);
    req.user = decode;
    next();
  } catch (error) {
    console.log(error.message);
  }
};

export const isAdmin = async (req, res, next) => {
  try {
    let user = await userModel.findById(req.user._id);
    if (user.role !== 1) {
      res.send({ message: "Unauthorized Access" });
    }
    next();
  } catch (error) {
    console.log(error.message);
  }
};
