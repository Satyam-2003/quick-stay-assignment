import Booking from "../models/Booking.js";
import Room from "../models/room.js";
import Hotel from "../models/Hotel.js";

// ✅ Create a new booking
export const createBooking = async (req, res) => {
  try {
    const { roomId, checkInDate, checkOutDate, guests, paymentMethod } =
      req.body;

    // Find room
    const room = await Room.findById(roomId).populate("hotel");
    if (!room)
      return res
        .status(404)
        .json({ success: false, message: "Room not found" });

    if (!room.isAvailable) {
      return res
        .status(400)
        .json({ success: false, message: "Room is not available" });
    }

    // Calculate total price (simple nights * pricePerNight)
    const nights =
      (new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) /
      (1000 * 60 * 60 * 24);

    const totalPrice = nights * room.pricePerNight;

    const booking = await Booking.create({
      user: req.user._id, // from authMiddleware
      room: room._id,
      hotel: room.hotel._id,
      checkInDate,
      checkOutDate,
      guests,
      totalPrice,
      status: "pending",
      paymentMethod,
      isPaid: false,
    });

    res.status(201).json({ success: true, booking });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Get all bookings of the logged-in user
export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("room")
      .populate("hotel");

    res.json({ success: true, bookings });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Get bookings for hotel owner
export const getOwnerBookings = async (req, res) => {
  try {
    // Find hotels owned by this user
    const hotels = await Hotel.find({ owner: req.user._id });
    const hotelIds = hotels.map((h) => h._id);

    const bookings = await Booking.find({ hotel: { $in: hotelIds } })
      .populate("user")
      .populate("room");

    res.json({ success: true, bookings });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Cancel booking (User)
export const cancelBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;

    const booking = await Booking.findById(bookingId);
    if (!booking)
      return res
        .status(404)
        .json({ success: false, message: "Booking not found" });

    // Ensure only the user who booked can cancel
    if (booking.user.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ success: false, message: "Not authorized" });
    }

    booking.status = "cancelled";
    await booking.save();

    res.json({ success: true, message: "Booking cancelled", booking });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
