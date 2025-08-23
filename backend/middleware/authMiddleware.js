import User from "../models/User.js";

export const protect = async (req, res, next) => {
  const { userId } = req.auth;

  if (!userId) {
    return res.status(400).json({ success: false, message: "Not authorised" });
  } else {
    const user = await User.findById(userId);
    req.user = user;
    next();
  }
};
