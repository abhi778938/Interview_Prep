import ErrorHandler from "../error/error.js";
import { Reservetion } from "../models/ReservetionSchema.js";

const reservationSubmit = async (req, res, next) => {
  const { firstName, lastName, phone, email, time, date } = req.body;

  if (!firstName || !lastName || !phone || !email || !time || !date) {
    return next(new ErrorHandler("Please fill all fields", 400));
  }

  try {
    await Reservetion.create({
      firstName,
      lastName,
      phone,
      email,
      time,
      date,
    });

    res.status(200).json({
      success: true,
      message: "Reservation Done",
    });
  } catch (error) {
    next(error);
  }
};

export default reservationSubmit;