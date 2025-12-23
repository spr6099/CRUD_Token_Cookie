import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

//helper function
const findEmail = async (email) => {
  const user = await User.findOne({ email });
  return user;
};

// implemented password hashing with bcrypt
// handled duplicate emails
//ensured the hashed password is not sent back in the response.

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // If  leave the password blank, bcrypt.hash will crash your server.
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    // MongoDB is case-sensitive, so it's best practice to convert emails to lowercase before saving or searching.
    const user = await findEmail(email.toLowerCase());

    if (user) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
    });

    const result = await newUser.save();

    const { password: _, ...userData } = result._doc;
    return res.status(200).json({ data: userData });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }
    const normalizedEmail = email.toLowerCase();
    const user = await findEmail(normalizedEmail);
    if (!user) {
      return res
        .status(404)
        .json({ message: "User not found please create one " });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(404)
        .json({ message: "PInvalid username and password" });
    }

    if (user.status === "pending" || user.status === "rejected") {
      return res
        .status(403)
        .json({ message: `Account is ${user.status}. Pls contact Admin` });
    }

    const { password: _, ...userData } = user._doc;

    const accessToken = jwt.sign(
      { id: user._id, role: user.role },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "15m" }
    );

    const refreshToken = jwt.sign(
      { id: user._id },
      process.env.REFRESH_TOKEN_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
      path: "/auth/refresh-token",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Login succesfull",
      accessToken,
      user: userData,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getMe = async (req, res) => {
  try {
    const id = req.userId;
    const user = await User.findById(id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error("getMe error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const refresh = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({ message: "No Refresh token" });
    }

    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
    // Fetch user from DB
    const user = await User.findById(decoded.id); // implement this function to get user by ID
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const accessToken = jwt.sign(
      { id: decoded.id, role: user.role },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "15m" }
    );
    return res.status(200).json({ accessToken });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
      path: "/auth/refresh-token",
    });

    return res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
