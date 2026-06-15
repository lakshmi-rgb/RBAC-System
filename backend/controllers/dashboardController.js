const User = require("../models/User");

exports.stats = async (req, res) => {
  const totalUsers =
    await User.countDocuments();

  const admins =
    await User.countDocuments({
      role: "Admin",
    });

  const instructors =
    await User.countDocuments({
      role: "Instructor",
    });

  const students =
    await User.countDocuments({
      role: "Student",
    });

  const recentUsers =
    await User.find()
      .sort({ createdAt: -1 })
      .limit(5);

  res.json({
    totalUsers,
    admins,
    instructors,
    students,
    recentUsers,
  });
};