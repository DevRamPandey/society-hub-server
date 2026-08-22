const { Router } = require("express");
const { registerUser, loginUser, logoutUser, getCurrentUser, updateProfile, updatePassword } = require("../controllers/auth.controller");
const { verifyJWT } = require("../middlewares/auth.middleware");

const router = Router();

router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/logout").post(verifyJWT, logoutUser);
router.route("/me").get(verifyJWT, getCurrentUser).patch(verifyJWT, updateProfile);
router.route("/password").patch(verifyJWT, updatePassword);

module.exports = router;
