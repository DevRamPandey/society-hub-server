const { Router } = require("express");
const { getMyNotifications, markAsRead, markAllAsRead } = require("../controllers/notification.controller");
const { verifyJWT } = require("../middlewares/auth.middleware");

const router = Router();

router.use(verifyJWT);

router.route("/").get(getMyNotifications);
router.route("/read-all").patch(markAllAsRead);
router.route("/:id/read").patch(markAsRead);

module.exports = router;
