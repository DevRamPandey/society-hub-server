const { Router } = require("express");
const { getAllFlats, getFlatById, createFlat, updateFlatStatus } = require("../controllers/flat.controller");
const { verifyJWT, restrictTo } = require("../middlewares/auth.middleware");

const router = Router();

router.use(verifyJWT);

router.route("/").get(getAllFlats).post(restrictTo("admin", "super_admin"), createFlat);
router.route("/:id").get(getFlatById);
router.route("/:id/status").patch(restrictTo("admin", "super_admin"), updateFlatStatus);

module.exports = router;
