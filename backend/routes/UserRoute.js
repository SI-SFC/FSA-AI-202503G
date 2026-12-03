
import express  from 'express';
import { Getusers, signup,login } from '../controllers/UserController.js';

const UserRoutes = express.Router();

UserRoutes.post("/users",signup)
UserRoutes.get("/users",Getusers)
UserRoutes.post("/login",login)

export default UserRoutes