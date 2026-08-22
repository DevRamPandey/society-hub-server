const { Router } = require("express");
const { getDocuments, createDocument, updateDocumentStatus } = require("../controllers/document.controller");
const { verifyJWT, restrictTo } = require("../middlewares/auth.middleware");

const router = Router();

router.use(verifyJWT);

router.route("/").get(getDocuments).post(createDocument);
router.route("/:id/status").patch(restrictTo("admin", "super_admin"), updateDocumentStatus);

module.exports = router;
