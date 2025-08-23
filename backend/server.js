import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./config/db.js";
import { clerkMiddleware } from "@clerk/express";
import clerkWebhook from "./controllers/clerkWebhooks.js";

const app = express();

await connectDB();

// Middleware
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.use(clerkMiddleware());

app.use('/api/clerk', clerkWebhook)
//Routes
app.get("/", (req, res) => {
  res.send("Api is working");
});

app.listen(PORT, () => {
  console.log("Server is running on port no. " + PORT);
});

export default app;
