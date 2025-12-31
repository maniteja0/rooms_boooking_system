import  resourcemodel from '../models/resource.js';
import  bookingmodel  from '../models/booking.js';
import { AuthRequest } from '../middlewares/jwt.js';
import {  Request, Response } from 'express';


export const addResource = async (req: Request, res: Response) => {
  const { name, type, description, imageUrl, available } = req.body;

  const newResource = new resourcemodel({ name, type, description, imageUrl, available });
  await newResource.save();

  res.json({ message: "Resource added", newResource });

};
export const getResources = async (req: Request, res: Response) => {
  const resources = await resourcemodel.find();
  if (!resources) {
    return res.status(404).json({ message: "No resources found" });
  }
  
  res.json(resources);
};

export const getResourceById = async (req: Request, res: Response) => {
  const resource = await resourcemodel.findById(req.params.id);
  res.json(resource);
};

export const bookresource = async (req: Request, res: Response) => {
  const { user, resource, date, startTime, endTime } = req.body;

  try {
    // Check for conflicting bookings
    const existingBooking = await bookingmodel.findOne({
      resource,
      date: new Date(date),
      status: { $ne: 'cancelled' }, // Ignore cancelled bookings
      $or: [
        { startTime: { $lt: endTime, $gte: startTime } }, // New booking starts within an existing one
        { endTime: { $gt: startTime, $lte: endTime } },   // New booking ends within an existing one
        { startTime: { $lte: startTime }, endTime: { $gte: endTime } } // New booking envelops an existing one
      ]
    });

    if (existingBooking) {
      return res.status(409).json({ message: 'This resource is already booked for the selected time slot.' });
    }

    const newBooking = new bookingmodel({ user, resource, date, startTime, endTime });
    await newBooking.save();
    res.status(201).json({ message: 'Resource booked successfully', booking: newBooking });
  } catch (error) {
    console.error('Error booking resource:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const cancelBooking = async (req: AuthRequest, res: Response) => {
  try {
    // We now have access to req.user.userId thanks to the updated middleware
    if (!req.user) {
        return res.status(401).json({ message: "User not authenticated" });
    }

    const booking = await bookingmodel.findOneAndUpdate(
      { 
        _id: req.params.id, 
        user: req.user.userId // Security: Ensure users can only cancel their own bookings
      }, 
      { status: 'cancelled' }, 
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found or unauthorized' });
    }

    res.json({ message: 'Booking cancelled successfully', booking });
  } catch (error) {
    console.error('Error cancelling booking:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateBooking = async (req: Request, res: Response) => {
  const booking = await bookingmodel.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ message: "Updated", booking });
};
export const filterResources = async (req: Request, res: Response) => {
  const { type, status } = req.query;
  const filter: any = {};
  if (type) filter.type = type;
  if (status) filter.available = status === 'available';
  const resources = await resourcemodel.find(filter);
  res.json(resources);
};
export const sortResources = async (req:Request, res: Response) => {
    const { by } = req.query;
    let sortOptions:any = {};
    if (by === 'date') {
      sortOptions = { createdAt: 1 };
    }
    const resources = await resourcemodel.find().sort(sortOptions);
    res.json(resources);
};  

export const searchResources = async (req: Request, res: Response) => {
  const { query } = req.query;
  const resources = await resourcemodel.find({
    $or: [
      { name: { $regex: query, $options: 'i' } },
      { type: { $regex: query, $options: 'i' } }
    ]
  });
  res.json(resources);
};



export const deleteResource = async (req: Request, res: Response) => {
  await resourcemodel.findByIdAndDelete(req.params.id);
  res.json({ message: "Resource deleted" });
};
