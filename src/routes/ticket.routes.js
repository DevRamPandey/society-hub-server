const { Router } = require("express");
const { 
  getAllTickets, getTicketById, createTicket, updateTicketStatus,
  getTicketComments, addTicketComment
} = require("../controllers/ticket.controller");
const { verifyJWT, restrictTo } = require("../middlewares/auth.middleware");

const router = Router();

router.use(verifyJWT);

router.route("/").get(getAllTickets).post(createTicket);
router.route("/:id").get(getTicketById);
router.route("/:id/status").patch(restrictTo("admin", "super_admin", "supervisor"), updateTicketStatus);

router.route("/:id/comments").get(getTicketComments).post(addTicketComment);

module.exports = router;
