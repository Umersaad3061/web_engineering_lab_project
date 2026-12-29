import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
      index: true,
    },
    prompt: {
      type: String,
      required: true,
      trim: true,
      maxlength: [500, "Prompt must be 500 characters or fewer"],
    },
    enhancedPrompt: {
      type: String,
      default: "",
      trim: true,
    },
    stylePreset: {
      type: String,
      default: "none",
      enum: [
        "none",
        "photorealistic",
        "digital-art",
        "3d-render",
        "anime",
        "cyberpunk",
        "watercolor",
      ],
    },
    imageUrl: {
      type: String,
      required: true,
    },
    isDemo: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

imageSchema.index({ userId: 1, createdAt: -1 });

const imageModel = mongoose.models.image || mongoose.model("image", imageSchema);

export default imageModel;
