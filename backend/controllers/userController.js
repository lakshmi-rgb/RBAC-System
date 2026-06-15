const User = require("../models/User");

exports.getProfile = async (req, res) => {
  const user = await User.findById(
    req.user.id
  ).select("-password");

  res.json(user);
};

exports.getUsers = async (req, res) => {
  const users = await User.find().select(
    "-password"
  );

  res.json(users);
};

exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message: "Deleted",
  });
};