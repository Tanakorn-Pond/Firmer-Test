const User = require("../models/user.model");

const getUsers = async () => {
  return User.find({ isDel: false }).sort({ username: 1 });
};

module.exports = {
  getUsers,
};
