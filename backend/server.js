import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./config/db.js";
import { clerkMiddleware } from "@clerk/express";
import clerkWebhook from "./controllers/clerkWebhooks.js";
import userRouter from "./routes/userRoutes.js";
import hotelRouter from "./routes/hotelRoute.js";
import roomRouter from "./routes/roomRoute.js";
import path from "path";
import bookingRouter from "./routes/bookingRoutes.js";

const app = express();

await connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(process.cwd(), "/uploads")));

const PORT = process.env.PORT || 3000;

app.use(clerkMiddleware());

app.use("/api/clerk", clerkWebhook);
//Routes
app.get("/", (req, res) => {
  res.send("Api is working");
});

app.use("/api/user", userRouter);
app.use("/api/hotels", hotelRouter);
app.use("/api/rooms", roomRouter);
app.use('/api/booking', bookingRouter);


app.listen(PORT, () => {
  console.log("Server is running on port no. " + PORT);
});

export default app;
