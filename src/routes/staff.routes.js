const { Router } = require("express");
const { getAllStaff, createStaff, updateStaffStatus } = require("../controllers/staff.controller");
const { verifyJWT, restrictTo } = require("../middlewares/auth.middleware");

const router = Router();

router.use(verifyJWT);

router.route("/").get(getAllStaff).post(restrictTo("admin", "super_admin"), createStaff);
router.route("/:id/status").patch(restrictTo("admin", "super_admin", "supervisor"), updateStaffStatus);

module.exports = router;
