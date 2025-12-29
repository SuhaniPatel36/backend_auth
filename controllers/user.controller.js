import userModel from "../models/user.model.js";
import { comparePassword, hashPassword } from "../helpers/auth.helper.js";
import JWT from "jsonwebtoken";
import bcrypt from "bcryptjs";

// User Registration || POST Method
export const userRegistration = async (req, res) => {
  try {
    let { name, email, password, confirmPassword, number, address } = req.body;

    switch (true) {
      case !name:
        return res.send({
          success: false,
          message: "Name Filed Is required",
        });
      case !email:
        return res.send({
          success: false,
          message: "Email Filed Is required",
        });
      case !password:
        return res.send({
          success: false,
          message: "Password Filed Is required",
        });
      case !confirmPassword:
        return res.send({
          success: false,
          message: "Confirm Password Filed Is required",
        });
      case !number:
        return res.send({
          success: false,
          message: "Number Filed Is required",
        });
      case !address:
        return res.send({
          success: false,
          message: "Address Filed Is required",
        });
    }

    const existUser = await userModel.findOne({ email: email });

    if (existUser) {
      return res.status(200).send({
        success: true,
        message: "User already Registered Please Login",
      });
    }

    if (password !== confirmPassword) {
      return res.send({
        success: false,
        message: "password and confirm password are not matched",
      });
    }

    let hp = await hashPassword(password);

    let user = new userModel({
      name: name,
      email: email,
      password: hp,
      number: number,
      address: address,
    });

    user = await user.save();

    res
      .status(201)
      .send({ success: true, message: "User Registration Succesfully", user });
  } catch (error) {
    console.log(error.message);
    res
      .status(500)
      .send({ success: false, message: "User Registration Failed" });
  }
};

// LOGIN || POST Method
export const userLogin = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email && !password) {
      return res.send({
        success: false,
        message: "Email and Password bot are required",
      });
    }

    let matchUser = await userModel.findOne({ email: email });

    if (!matchUser) {
      return res.send({
        success: false,
        message: "User not found please register",
      });
    }

    let comparePassword = await bcrypt.compare(password, matchUser.password);

    if (!comparePassword) {
      return res.send({ success: false, message: "Password are invalid" });
    }

    //  Access Token
    const accessToken = JWT.sign(
      { _id: matchUser._id },
      process.env.JWT_SECRET,
      {
        expiresIn: "15m",
      }
    );

    //  Refresh Token
    const refreshToken = JWT.sign(
      { _id: matchUser._id },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: "7d" }
    );

    matchUser.refreshToken = refreshToken;

    await matchUser.save();

    res.status(200).send({
      success: true,
      message: "User Login Succesfully",
      matchUser,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).send({
      success: false,
      message: "user login failed",
      error: error.message,
    });
  }
};

// Refresh Token

export const refreshAccessToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.send({ success: false, message: "Refresh token required" });
    }

    const user = await userModel.findOne({ refreshToken });
    if (!user) {
      return res.send({ success: false, message: "Invalid refresh token" });
    }

    JWT.verify(refreshToken, process.env.JWT_REFRESH_SECRET, (err, decoded) => {
      if (err) {
        return res.send({ success: false, message: "Refresh token expired" });
      }

      const newAccessToken = JWT.sign(
        { _id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "15m" }
      );

      res.send({
        success: true,
        accessToken: newAccessToken,
      });
    });
  } catch (error) {
    res.status(500).send({ success: false, message: error.message });
  }
};
