const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

const comparePassword = async (plainPassword, storedPassword) => {
  if (!storedPassword) return false;

  // Support existing plain-text passwords and bcrypt-hashed passwords.
  if (storedPassword.startsWith("$2a$") || storedPassword.startsWith("$2b$")) {
    return bcrypt.compare(plainPassword, storedPassword);
  }

  return plainPassword === storedPassword;
};

const login = async ({ username, password }) => {
  if (!username || !password) {
    const error = new Error("username and password are required");
    error.statusCode = 400;
    throw error;
  }

  const user = await User.findOne({
    username: String(username).trim(),
    isDel: false,
  }).select("+password");

  if (!user || !user.isActive) {
    const error = new Error("Invalid credentials");
    error.statusCode = 401;
    throw error;
  }

  const isMatch = await comparePassword(String(password), user.password);
  if (!isMatch) {
    const error = new Error("Invalid credentials");
    error.statusCode = 401;
    throw error;
  }

  if (!process.env.JWT_SECRET) {
    const error = new Error("JWT_SECRET is not configured");
    error.statusCode = 500;
    throw error;
  }

  const payload = {
    id: String(user._id),
    username: user.username,
    level: user.level,
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1d" });

  return {
    token,
    user: {
      id: user._id,
      username: user.username,
      code: user.code,
      prefix: user.prefix,
      firstname: user.firstname,
      lastname: user.lastname,
      level: user.level,
    },
  };
};

module.exports = {
  login,
};
