const router = require("express").Router();

const auth = require(
  "../middleware/authMiddleware"
);

const {
  stats,
} = require("../controllers/dashboardController");

router.get(
  "/dashboard/stats",
  auth,
  stats
);

module.exports = router;