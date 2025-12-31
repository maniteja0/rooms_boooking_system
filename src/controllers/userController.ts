import bookingmodel from '../models/booking.js';
import { Request, Response } from 'express';

export const getUserBookings = async (req: Request, res: Response) => {
  const bookings = await bookingmodel.find({ user: req.params.id });
  res.json(bookings);
};
