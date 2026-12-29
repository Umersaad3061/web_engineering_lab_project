const makeSampleSvg = (c1, c2, c3, title, tag, shape) => {
  const shapes = {
    mountains: `<path d="M0 300 L105 165 L195 255 L290 135 L400 285 L400 400 L0 400 Z" fill="#0f172a" fill-opacity="0.32"/><circle cx="305" cy="105" r="46" fill="#fef3c7" fill-opacity="0.88"/>`,
    rings: `<circle cx="200" cy="175" r="105" fill="none" stroke="#ffffff" stroke-opacity="0.38" stroke-width="20"/><circle cx="200" cy="175" r="62" fill="#ffffff" fill-opacity="0.22"/><circle cx="110" cy="95" r="32" fill="${c3}" fill-opacity="0.65"/>`,
    waves: `<path d="M0 245 Q100 185 200 245 T400 245 L400 400 L0 400 Z" fill="#ffffff" fill-opacity="0.2"/><path d="M0 290 Q110 235 210 290 T400 290 L400 400 L0 400 Z" fill="#0f172a" fill-opacity="0.28"/><circle cx="120" cy="120" r="52" fill="#ffffff" fill-opacity="0.35"/>`,
    arch: `<rect x="112" y="96" width="176" height="220" rx="88" fill="#ffffff" fill-opacity="0.22" stroke="#ffffff" stroke-opacity="0.45" stroke-width="3"/><circle cx="200" cy="168" r="42" fill="#fde68a" fill-opacity="0.85"/>`,
    grid: `<g stroke="#ffffff" stroke-opacity="0.2" stroke-width="2"><line x1="0" y1="250" x2="400" y2="250"/><line x1="0" y1="295" x2="400" y2="295"/><line x1="0" y1="340" x2="400" y2="340"/><line x1="200" y1="220" x2="40" y2="400"/><line x1="200" y1="220" x2="200" y2="400"/><line x1="200" y1="220" x2="360" y2="400"/></g><circle cx="200" cy="165" r="72" fill="#fde047" fill-opacity="0.85"/>`,
    orb: `<circle cx="200" cy="175" r="95" fill="url(#orbG)"/><circle cx="165" cy="140" r="24" fill="#ffffff" fill-opacity="0.45"/>`,
  };

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="55%" stop-color="${c2}"/>
        <stop offset="100%" stop-color="${c3}"/>
      </linearGradient>
      <radialGradient id="orbG" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
        <stop offset="50%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="#0f172a" stop-opacity="0.85"/>
      </radialGradient>
    </defs>
    <rect width="400" height="400" fill="url(#bg)"/>
    ${shapes[shape] || shapes.orb}
    <rect x="20" y="324" width="360" height="56" rx="16" fill="#0f172a" fill-opacity="0.45"/>
    <text x="38" y="348" fill="#e2e8f0" font-family="system-ui, sans-serif" font-size="11" font-weight="600" letter-spacing="1.4">${tag}</text>
    <text x="38" y="368" fill="#ffffff" font-family="system-ui, sans-serif" font-size="15" font-weight="600">${title}</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const sampleImages = [
  {
    id: "sample-1",
    prompt: "Golden alpine sunrise over misty pine valley",
    style: "Photorealistic",
    url: makeSampleSvg("#f97316", "#ec4899", "#4f46e5", "Golden Alpine Sunrise", "PHOTOREALISTIC", "mountains"),
  },
  {
    id: "sample-2",
    prompt: "Neon cyberpunk horizon with retro synthwave sun",
    style: "Cyberpunk",
    url: makeSampleSvg("#0f172a", "#7c3aed", "#ec4899", "Synthwave Horizon", "CYBERPUNK", "grid"),
  },
  {
    id: "sample-3",
    prompt: "Minimal glass sculpture floating in pastel studio light",
    style: "3D Render",
    url: makeSampleSvg("#06b6d4", "#6366f1", "#a855f7", "Floating Glass Orb", "3D RENDER", "orb"),
  },
  {
    id: "sample-4",
    prompt: "Serene coastal waves rendered in soft watercolor wash",
    style: "Watercolor",
    url: makeSampleSvg("#14b8a6", "#0ea5e9", "#6366f1", "Calm Coastal Waves", "WATERCOLOR", "waves"),
  },
  {
    id: "sample-5",
    prompt: "Dreamy desert archway glowing under twilight sky",
    style: "Digital Art",
    url: makeSampleSvg("#f59e0b", "#ef4444", "#8b5cf6", "Twilight Archway", "DIGITAL ART", "arch"),
  },
  {
    id: "sample-6",
    prompt: "Abstract concentric chrome rings in emerald mist",
    style: "Digital Art",
    url: makeSampleSvg("#10b981", "#0d9488", "#1d4ed8", "Emerald Geometry", "DIGITAL ART", "rings"),
  },
];

export const stepsData = [
  {
    title: "Describe Your Vision",
    description:
      "Type a short phrase or detailed scene description, and optionally pick an artistic style preset.",
    iconKey: "eye",
  },
  {
    title: "Watch the Magic",
    description:
      "Our AI backend processes your prompt securely through the Clipdrop engine in just seconds.",
    iconKey: "wand",
  },
  {
    title: "Download & Save History",
    description:
      "Preview your artwork, download it instantly in high resolution, and revisit past creations anytime.",
    iconKey: "download",
  },
];

export const testimonialsData = [
  {
    name: "Ayesha Khan",
    role: "UI/UX Designer",
    initials: "AK",
    accent: "from-sky-500 to-indigo-500",
    stars: 5,
    text: "Imagify cut my concept-boarding time in half. I can test lighting moods and color palettes in seconds before opening Figma.",
  },
  {
    name: "Bilal Ahmed",
    role: "Content Creator",
    initials: "BA",
    accent: "from-emerald-500 to-teal-500",
    stars: 5,
    text: "Clean interface, super fast results, and the credit system makes it easy to budget visuals for all my weekly thumbnails.",
  },
  {
    name: "Hina Tariq",
    role: "Frontend Developer",
    initials: "HT",
    accent: "from-amber-500 to-rose-500",
    stars: 5,
    text: "The style presets and saved prompt history make iterating on hero illustrations effortless and fun.",
  },
];

export const stylePresets = [
  { id: "none", label: "Default" },
  { id: "photorealistic", label: "Photorealistic" },
  { id: "digital-art", label: "Digital Art" },
  { id: "3d-render", label: "3D Render" },
  { id: "anime", label: "Anime" },
  { id: "cyberpunk", label: "Cyberpunk" },
  { id: "watercolor", label: "Watercolor" },
];

export const samplePrompts = [
  "A futuristic floating library above misty clouds at sunset",
  "Cozy coffee shop interior in Tokyo during gentle rain, anime style",
  "Minimalist ceramic vase with dried eucalyptus on warm linen, studio photo",
  "Astronaut walking across a glowing crystal canyon on Mars",
];

export const defaultPlans = [
  {
    id: "Basic",
    price: 10,
    credits: 100,
    description: "Best for personal use and quick experiments.",
  },
  {
    id: "Advanced",
    price: 50,
    credits: 500,
    description: "Best for creators, designers, and regular projects.",
    popular: true,
  },
  {
    id: "Business",
    price: 250,
    credits: 5000,
    description: "Best for teams, agencies, and high-volume generation.",
  },
];
