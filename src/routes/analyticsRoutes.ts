import express from 'express';
import { usageAnalytics, topRooms } from '../controllers/analyticsController.js';

export const analyticsRouter = express.Router();

analyticsRouter.get('/usage', usageAnalytics);
analyticsRouter.get('/top-rooms', topRooms);