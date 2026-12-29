import express from "express";
import {
  generateImage,
  getImageHistory,
  deleteImage,
} from "../controllers/imageController.js";
import userAuth from "../middlewares/auth.js";

const imageRouter = express.Router();

imageRouter.post("/generate-image", userAuth, generateImage);
imageRouter.get("/history", userAuth, getImageHistory);
imageRouter.delete("/history/:id", userAuth, deleteImage);

export default imageRouter;
