import express from "express";
import { register } from "../controllers/authController";
import auth from "../middleware/auth";

const authRouter = express.Router();

authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.post('/user', auth, getUser);

export default authRouter;