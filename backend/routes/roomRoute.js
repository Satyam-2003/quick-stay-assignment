import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";
import { 
  createRoom, 
  getRooms, 
  getOwnerRooms, 
  toggleRoomAvailability 
} from "../controllers/roomController.js";

const roomRouter = express.Router();

// ✅ Create Room (Hotel Owner only, max 4 images)
roomRouter.post("/", upload.array("images", 4), protect, createRoom);

// ✅ Get all available rooms (Users)
roomRouter.get("/", getRooms);

// ✅ Get rooms of logged-in hotel owner
roomRouter.get("/owner", protect, getOwnerRooms);

// ✅ Toggle room availability (Hotel Owner)
roomRouter.patch("/:roomId/toggle", protect, toggleRoomAvailability);

export default roomRouter;
