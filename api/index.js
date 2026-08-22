const dotenv = require("dotenv");
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("../src/config/db");
const { errorHandler } = require("../src/middlewares/error.middleware");

dotenv.config();

const app = express();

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

// Routes Import
const authRouter = require("../src/routes/auth.routes");
const userRouter = require("../src/routes/user.routes");
const flatRouter = require("../src/routes/flat.routes");
const residentRouter = require("../src/routes/resident.routes");
const vehicleRouter = require("../src/routes/vehicle.routes");
const ticketRouter = require("../src/routes/ticket.routes");
const staffRouter = require("../src/routes/staff.routes");
const uploadRouter = require("../src/routes/upload.routes");

// Routes Declaration
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/flats", flatRouter);
app.use("/api/residents", residentRouter);
app.use("/api/vehicles", vehicleRouter);
app.use("/api/tickets", ticketRouter);
app.use("/api/staff", staffRouter);
app.use("/api/upload", uploadRouter);

// Global Error Handler
app.use(errorHandler);

app.get("/", (req, res) => {
  res.send("Anupam Apartment API is running");
});

// For Vercel Serverless
module.exports = app;

// For local development
if (require.main === module) {
  const PORT = process.env.PORT || 5001;
  app.listen(PORT, () => {
    console.log(`Server is running at port : ${PORT}`);
  });
}
