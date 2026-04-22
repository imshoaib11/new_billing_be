import auth from '../common/auth.js'
import { Router } from "express";
import userService from "../Service/userService.js";

const userRouter = Router();

userRouter.post('/newuser',auth.validate, auth.adminGuard, userService.createUser)
userRouter.post('/login',userService.loginUser)
userRouter.post('/verify-otp',userService.verifyOtp)
userRouter.get('/users',auth.validate, userService.getUsers)
export default userRouter