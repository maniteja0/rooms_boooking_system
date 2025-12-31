import dbconnect from "./conf/db.js";
import express from "express";
import router from "./routes/authRoutes.js";
import { resourceRouter }  from "./routes/resourceRoutes.js";
import { analyticsRouter } from "./routes/analyticsRoutes.js";
import { userRouter } from "./routes/userRoutes.js";
import dotenv from "dotenv";

dotenv.config();
import cors from "cors";


const app = express();

app.use(cors());
const startServer = async () => {
 try {
    await dbconnect();
   
    const PORT = process.env.PORT || 5000;


    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    
    console.error('Failed to start server:', error);

  
    process.exit(1);
  }
}
// Parse JSON bodies (must be registered before routes)
app.use(express.json());

// Mount routers
app.use('/', resourceRouter);
app.use('/', analyticsRouter);
app.use('/', userRouter);
app.use('/', router);

startServer();