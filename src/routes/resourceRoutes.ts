import express from 'express';
import { authorization, admin } from "../middlewares/jwt.js";
import {
    getResources,
    getResourceById,
    bookresource,
    cancelBooking,
    updateBooking,
    searchResources,
    filterResources,
    sortResources,
    addResource,
    deleteResource
} from "../controllers/resourceController.js";


export const resourceRouter = express.Router();

resourceRouter.get('/getres', getResources);
resourceRouter.get('/:id', getResourceById);
resourceRouter.post('/book', authorization, bookresource);
resourceRouter.put('/:id/cancel', authorization, cancelBooking);
resourceRouter.put('/:id/update', authorization, updateBooking);
resourceRouter.post('/addresource', authorization, admin, addResource);
resourceRouter.get('/search/query', searchResources);   
resourceRouter.get('/filter/type/available', filterResources); 
resourceRouter.get('/sort/by', sortResources); 
resourceRouter.delete('/:id', authorization, admin, deleteResource);
