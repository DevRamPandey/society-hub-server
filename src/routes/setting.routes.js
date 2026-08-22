const { Router } = require("express");
const { getSettings, updateSettings } = require("../controllers/setting.controller");
const { verifyJWT, restrictTo } = require("../middlewares/auth.middleware");

const router = Router();

router.use(verifyJWT);

router.route("/").get(getSettings);
router.route("/").patch(restrictTo("admin", "super_admin"), updateSettings);

module.exports = router;
