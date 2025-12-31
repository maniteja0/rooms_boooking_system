import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";



// Extended request types
interface TokenPayload {
  userId: string;
  username: string;
  email: string;
  role: 'student' | 'faculty' | 'admin';
}

// Extend Express Request to include the user object
export interface AuthRequest extends Request {
  user?: TokenPayload;
}

// Verify JWT
const authorization = async (request: AuthRequest, response: Response, next: NextFunction) => {
  const authHeader = request.headers.authorization;
  const jwtToken = authHeader?.split(" ")[1];

  if (!jwtToken) {
    return response.status(401).json({ message: "Headers Not Found" });
  }

  try {
    const secret = process.env.JWT_SECRET || "fallback_secret";
    const decoded = jwt.verify(jwtToken, secret) as TokenPayload;

    // Attach the entire user object to the request
    request.user = decoded;
    next();
  } catch (err) {
    return response.status(401).json({ message: "Invalid or expired token" });
  }
};

// Admin-only middleware
const admin = (request: AuthRequest, response: Response, next: NextFunction) => {

  if (request.user && request.user.role === "admin") {
    next();
  } else {
    response.status(403).json({ message: "Not authorized as an admin" });
  }
};

export { authorization, admin };