import express from 'express'
import { loginUser, registerUser, adminLogin } from '../controllers/userController.js';
import userModel from '../models/usermodel.js';
const route = express.Router();


route.post('/register',registerUser)
route.post('/login',loginUser)
route.post('/admin',adminLogin)

export default route;