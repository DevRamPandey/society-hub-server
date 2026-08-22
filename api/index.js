const dotenv = require("dotenv");
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const http = require("http");
const { Server } = require("socket.io");
const connectDB = require("../src/config/db");
const { errorHandler } = require("../src/middlewares/error.middleware");

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors({
  origin: (origin, callback) => callback(null, true),
  credentials: true,
}));
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());

// Connect to MongoDB
connectDB();

// Seed Default Rooms
const { ChatRoom } = require("../src/models/ChatRoom");
const seedRooms = async () => {
  const defaultRooms = [
    { name: "General Society", description: "All residents and staff", roomId: "room_society", roles: ["admin", "supervisor", "guard", "owner", "tenant", "broker"] },
    { name: "Owners Only", description: "Discussions for flat owners", roomId: "room_owners", roles: ["admin", "owner"] },
    { name: "Tenants Community", description: "Discussions for tenants", roomId: "room_tenants", roles: ["admin", "tenant"] },
    { name: "Admin & Staff", description: "Management and security coordination", roomId: "room_admin", roles: ["admin", "supervisor", "guard"] }
  ];
  for (const r of defaultRooms) {
    await ChatRoom.updateOne({ roomId: r.roomId }, { $set: r }, { upsert: true });
  }
};
seedRooms().catch(console.error);

// Routes Import
const authRouter = require("../src/routes/auth.routes");
const userRouter = require("../src/routes/user.routes");
const flatRouter = require("../src/routes/flat.routes");
const residentRouter = require("../src/routes/resident.routes");
const vehicleRouter = require("../src/routes/vehicle.routes");
const ticketRouter = require("../src/routes/ticket.routes");
const staffRouter = require("../src/routes/staff.routes");
const uploadRouter = require("../src/routes/upload.routes");
const chatRouter = require("../src/routes/chat.routes");
const documentRouter = require("../src/routes/document.routes");
const notificationRouter = require("../src/routes/notification.routes");
const settingRouter = require("../src/routes/setting.routes");

// Routes Declaration
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/flats", flatRouter);
app.use("/api/residents", residentRouter);
app.use("/api/vehicles", vehicleRouter);
app.use("/api/tickets", ticketRouter);
app.use("/api/staff", staffRouter);
app.use("/api/upload", uploadRouter);
app.use("/api/chat", chatRouter);
app.use("/api/documents", documentRouter);
app.use("/api/notifications", notificationRouter);
app.use("/api/settings", settingRouter);

// Global Error Handler
app.use(errorHandler);

app.get("/", (req, res) => {
  res.send("Anupam Apartment API is running");
});

// Socket Handlers
const { handleChatSockets } = require("../src/sockets/chat.socket");
handleChatSockets(io);

// For Vercel Serverless
module.exports = server;

// For local development
if (require.main === module) {
  const PORT = process.env.PORT || 5001;
  server.listen(PORT, () => {
    console.log(`Server is running at port : ${PORT}`);
  });
}
