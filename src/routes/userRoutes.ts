import express from 'express';
import { getUserBookings } from '../controllers/userController.js';

export const userRouter = express.Router();

userRouter.get('/:id/bookings', getUserBookings);