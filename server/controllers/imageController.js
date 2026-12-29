import axios from "axios";
import FormData from "form-data";
import userModel from "../models/userModel.js";
import imageModel from "../models/imageModel.js";
import { STYLE_PRESETS, isDemoModeEnabled } from "../config/constants.js";
import { createDemoImageDataUrl } from "../utils/demoImage.js";

export const generateImage = async (req, res, next) => {
  let creditDeducted = false;
  const userId = req.userId;

  try {
    const rawPrompt = String(req.body.prompt || "").trim();
    const stylePreset = STYLE_PRESETS[req.body.stylePreset]
      ? req.body.stylePreset
      : "none";

    if (!rawPrompt) {
      return res.status(400).json({
        success: false,
        message: "Please enter a text prompt to generate an image.",
      });
    }

    if (rawPrompt.length > 500) {
      return res.status(400).json({
        success: false,
        message: "Prompt must be 500 characters or fewer.",
      });
    }

    // Atomically check and deduct 1 credit to avoid race conditions
    const updatedUser = await userModel.findOneAndUpdate(
      { _id: userId, creditBalance: { $gte: 1 } },
      { $inc: { creditBalance: -1 } },
      { new: true }
    );

    if (!updatedUser) {
      const existingUser = await userModel.findById(userId).select("creditBalance");
      if (!existingUser) {
        return res.status(404).json({
          success: false,
          message: "User account not found.",
        });
      }

      return res.status(402).json({
        success: false,
        message: "Insufficient credit balance. Please buy more credits.",
        creditBalance: existingUser.creditBalance,
      });
    }

    creditDeducted = true;

    const styleSuffix = STYLE_PRESETS[stylePreset];
    const enhancedPrompt = styleSuffix ? `${rawPrompt}, ${styleSuffix}` : rawPrompt;

    let resultImage = null;
    let isDemo = false;

    if (process.env.CLIPDROP_API) {
      const formData = new FormData();
      formData.append("prompt", enhancedPrompt);

      const { data } = await axios.post(
        "https://clipdrop-api.co/text-to-image/v1",
        formData,
        {
          headers: {
            "x-api-key": process.env.CLIPDROP_API,
            ...formData.getHeaders(),
          },
          responseType: "arraybuffer",
          timeout: 60000,
        }
      );

      const base64Image = Buffer.from(data, "binary").toString("base64");
      resultImage = `data:image/png;base64,${base64Image}`;
    } else if (isDemoModeEnabled()) {
      resultImage = createDemoImageDataUrl(rawPrompt, stylePreset);
      isDemo = true;
    } else {
      throw Object.assign(
        new Error("CLIPDROP_API is not configured on the server."),
        { statusCode: 503 }
      );
    }

    const savedImage = await imageModel.create({
      userId,
      prompt: rawPrompt,
      enhancedPrompt,
      stylePreset,
      imageUrl: resultImage,
      isDemo,
    });

    return res.json({
      success: true,
      message: isDemo
        ? "Demo preview generated (set CLIPDROP_API for live AI images)."
        : "Image generated successfully!",
      creditBalance: updatedUser.creditBalance,
      resultImage,
      imageId: savedImage._id,
      stylePreset,
      isDemo,
      createdAt: savedImage.createdAt,
    });
  } catch (error) {
    // Refund reserved credit if image generation failed
    if (creditDeducted) {
      await userModel.findByIdAndUpdate(userId, { $inc: { creditBalance: 1 } });
    }

    if (error.response) {
      const status = error.response.status;
      return res.status(status >= 400 && status < 600 ? status : 502).json({
        success: false,
        message:
          status === 401 || status === 403
            ? "Invalid Clipdrop API key. Check server/.env."
            : "Failed to generate image from Clipdrop API. Your credit was refunded.",
      });
    }

    next(error);
  }
};

export const getImageHistory = async (req, res, next) => {
  try {
    const limit = Math.min(Math.max(Number(req.query.limit) || 12, 1), 30);

    const images = await imageModel
      .find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    return res.json({
      success: true,
      images,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteImage = async (req, res, next) => {
  try {
    const { id } = req.params;

    const deleted = await imageModel.findOneAndDelete({
      _id: id,
      userId: req.userId,
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Image not found.",
      });
    }

    return res.json({
      success: true,
      message: "Image removed from history.",
    });
  } catch (error) {
    next(error);
  }
};
