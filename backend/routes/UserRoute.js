
import express  from 'express';
import { Getusers, signup } from '../controllers/UserController.js';

const UserRoutes = express.Router();

UserRoutes.post("/users",signup)
UserRoutes.get("/users",Getusers)

export default UserRoutes