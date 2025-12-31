import mongoose from 'mongoose';
export interface IResource extends Document {
    name: string;
    type: string;
    description?: string;
    imageUrl?: string;
    available: boolean;
}
const resourceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true }, // room, lab, sports
  description: { type: String, required: true },
  imageUrl: { type: String },
  available: { type: Boolean, default: true }
});

const resourcemodel= mongoose.model<IResource>('Resource', resourceSchema);
export default resourcemodel;