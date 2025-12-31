import mongoose from 'mongoose';
export interface IUser extends Document {
    username: string;
    email: string;
    password: string;
    role: 'student' | 'faculty' | 'admin';
   
}

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'faculty', 'admin'], default: 'student' }
});

const usermodel= mongoose.model<IUser>('User', userSchema);
export default usermodel;
