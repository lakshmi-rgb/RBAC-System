const router = require("express").Router();

const auth = require(
  "../middleware/authMiddleware"
);

const {
  getProfile,
  getUsers,
  deleteUser,
} = require("../controllers/userController");

router.get("/profile", auth, getProfile);

router.get("/users", auth, getUsers);

router.delete(
  "/users/:id",
  auth,
  deleteUser
);

module.exports = router;