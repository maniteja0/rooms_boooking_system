import mongoose from 'mongoose';
export interface IBooking extends Document {
    user: mongoose.Schema.Types.ObjectId;
    resource: mongoose.Schema.Types.ObjectId;
    date: Date;
    startTime: string;
    endTime: string;
    status: 'booked' | 'cancelled' | 'completed';
}
const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  resource: { type: mongoose.Schema.Types.ObjectId, ref: 'Resource', required: true },
  date: { type: Date, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  status: { type: String, enum: ['booked', 'cancelled', 'completed'], default: 'booked' }
});
const bookingmodel= mongoose.model<IBooking>('Booking', bookingSchema);
export default bookingmodel;
