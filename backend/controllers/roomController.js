import Room from "../models/room.js";
import Hotel from "../models/Hotel.js";
import User from "../models/User.js";

// ✅ Create a new room for a hotel (only owner can do this)
export const createRoom = async (req, res) => {
  try {
    const { hotel, roomType, pricePerNight, amenities } = req.body;

    // Cloudinary uploaded images
    const images = req.files.map(file => file.path); // Cloudinary gives URL in file.path

    const room = await Room.create({
      hotel,
      roomType,
      pricePerNight,
      amenities: amenities ? amenities.split(",") : [],
      images,
    });

    await Hotel.findByIdAndUpdate(hotel, { $push: { rooms: room._id } });

    res.status(201).json({ success: true, room });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// ✅ Get all rooms (for users browsing hotels)
export const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find({ isAvailable: true }).populate("hotel");
    res.json({ success: true, data: rooms });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Get all rooms owned by the logged-in hotel owner
export const getOwnerRooms = async (req, res) => {
  try {
    const ownerId = req.user._id;

    // Get all hotels of this owner
    const hotels = await Hotel.find({ owner: ownerId }).select("_id");

    const hotelIds = hotels.map((h) => h._id);

    const rooms = await Room.find({ hotel: { $in: hotelIds } }).populate(
      "hotel"
    );

    res.json({ success: true, data: rooms });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Toggle room availability (owner can mark room as available/unavailable)
export const toggleRoomAvailability = async (req, res) => {
  try {
    const { roomId } = req.params;
    const ownerId = req.user._id;

    const room = await Room.findById(roomId).populate("hotel");
    if (!room) {
      return res
        .status(404)
        .json({ success: false, message: "Room not found" });
    }

    // Ensure only the owner of this hotel can update the room
    if (String(room.hotel.owner) !== String(ownerId)) {
      return res
        .status(403)
        .json({ success: false, message: "Not authorized" });
    }

    room.isAvailable = !room.isAvailable;
    await room.save();

    res.json({
      success: true,
      data: room,
      message: "Room availability updated",
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
