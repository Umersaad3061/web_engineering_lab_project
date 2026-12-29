export const DEFAULT_FREE_CREDITS = 5;

export const CREDIT_PLANS = {
  Basic: {
    id: "Basic",
    price: 10,
    credits: 100,
    description: "Best for personal use and quick experiments.",
  },
  Advanced: {
    id: "Advanced",
    price: 50,
    credits: 500,
    description: "Best for creators, designers, and regular projects.",
  },
  Business: {
    id: "Business",
    price: 250,
    credits: 5000,
    description: "Best for teams, agencies, and high-volume generation.",
  },
};

export const STYLE_PRESETS = {
  none: "",
  photorealistic: "ultra detailed photorealistic photography, natural lighting, 8k",
  "digital-art": "vibrant digital art illustration, clean composition, rich colors",
  "3d-render": "isometric 3D render, soft global illumination, Pixar style, octane render",
  anime: "high quality anime artwork, expressive lighting, studio quality lineart",
  cyberpunk: "cyberpunk neon aesthetic, rain reflections, moody cinematic atmosphere",
  watercolor: "delicate watercolor painting on textured paper, soft pastel gradients",
};

export const isDemoModeEnabled = () => {
  return String(process.env.ALLOW_DEMO_MODE ?? "true").toLowerCase() === "true";
};
