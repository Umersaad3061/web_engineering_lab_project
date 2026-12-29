import express from "express";
import {
  registerUser,
  loginUser,
  userCredits,
  getPlans,
  paymentRazorpay,
  verifyRazorpay,
} from "../controllers/userController.js";
import userAuth from "../middlewares/auth.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.get("/credits", userAuth, userCredits);
userRouter.get("/plans", getPlans);
userRouter.post("/pay-razor", userAuth, paymentRazorpay);
userRouter.post("/verify-razor", userAuth, verifyRazorpay);

export default userRouter;
