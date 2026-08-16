const { Router } = require("express");
const { getAllVehicles, getVehicleById, createVehicle, updateVehicleStatus } = require("../controllers/vehicle.controller");
const { verifyJWT } = require("../middlewares/auth.middleware");

const router = Router();

router.use(verifyJWT);

router.route("/").get(getAllVehicles).post(createVehicle);
router.route("/:id").get(getVehicleById);
router.route("/:id/status").patch(updateVehicleStatus);

module.exports = router;
