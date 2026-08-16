const { Router } = require("express");
const { getAllUsers, toggleUserStatus } = require("../controllers/user.controller");
const { verifyJWT, restrictTo } = require("../middlewares/auth.middleware");

const router = Router();

router.use(verifyJWT);

// Only admins and super_admins can manage users
router.route("/").get(restrictTo("admin", "super_admin"), getAllUsers);
router.route("/:id/status").patch(restrictTo("admin", "super_admin"), toggleUserStatus);

module.exports = router;
