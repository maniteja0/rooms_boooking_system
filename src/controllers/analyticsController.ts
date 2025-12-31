import  bookingmodel  from '../models/booking.js';
import { Request, Response } from 'express';

export const usageAnalytics = async (req: Request, res: Response) => {
  const usage = await bookingmodel.aggregate([
    { $group: { _id: "$resource", totalBookings: { $sum: 1 } } }
  ]);
  res.json(usage);
};

export const topRooms = async (req: Request, res: Response) => {
  const top = await bookingmodel.aggregate([
    { $group: { _id: "$resource", totalBookings: { $sum: 1 } } },
    { $sort: { totalBookings: -1 } },
    { $limit: 5 }
  ]);
  res.json(top);
};



