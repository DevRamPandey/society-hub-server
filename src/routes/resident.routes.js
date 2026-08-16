const { Router } = require("express");
const { 
  getAllOwners, createOwner, 
  getAllTenants, createTenant, 
  getAllMembers, createMember 
} = require("../controllers/resident.controller");
const { verifyJWT, restrictTo } = require("../middlewares/auth.middleware");

const router = Router();

router.use(verifyJWT);

// Owners
router.route("/owners").get(getAllOwners).post(restrictTo("admin", "super_admin"), createOwner);

// Tenants
router.route("/tenants").get(getAllTenants).post(restrictTo("admin", "super_admin", "broker", "owner"), createTenant);

// Members
router.route("/members").get(getAllMembers).post(createMember);

module.exports = router;
