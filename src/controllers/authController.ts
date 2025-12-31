import { Request, Response } from 'express';
import usermodel from '../models/user.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
const register = async (req: Request, res: Response) => {
    const {username, email, password, role } = req.body;
    try{
        const existingUser = await usermodel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        else{
            const hashedPassword = await bcrypt.hash(password, 10);
            const newUser = new usermodel({
                username,
                email,
                password: hashedPassword,
                role
            });
            await newUser.save();
            res.status(201).json({ message: 'User registered successfully' });
        }
       
    }
    catch (error) {
        console.error('Error registering user:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

// ... existing imports
const loginUser = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    try {
        const user = await usermodel.findOne({ email });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        // Create the token payload
        const payload = { 
            userId: user._id, 
            username: user.username, 
            role: user.role // This is already lowercase in your model
        };

        const token = jwt.sign(
            payload, 
            process.env.JWT_SECRET || "fallback_secret", 
            { expiresIn: '24h' }
        );

        res.status(200).json({ 
            message: 'Login successful', 
            token, 
            user: payload 
        });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
}
export { register, loginUser };