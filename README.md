# Imagify — Full-Stack AI Text-to-Image Generator (MERN SaaS)

**Student Name:** Umar Saad  
**Registration Number:** BSE241062  
**GitHub Repository:** https://github.com/Umersaad3061/web_engineering_lab_project.git  
**Tutorial Reference:** [How To Create Full Stack Text to Image Generator AI SaaS App Using React JS (GreatStack)](https://youtu.be/DSGFZb8KiO8)

---

## Overview

Imagify is a full-stack **MERN SaaS** web application that transforms natural-language text prompts into downloadable images using the **Clipdrop Text-to-Image API**, backed by **JWT authentication**, a **credit-based usage model**, **Razorpay online payment verification**, and persistent **MongoDB** storage.

### Refinements Beyond the Base Tutorial
- **Atomic credit deduction & refund:** Uses MongoDB `findOneAndUpdate` with `creditBalance: { $gte: 1 }` to prevent negative balances or race conditions, and automatically refunds credits if an external API call fails.
- **HMAC-SHA256 payment verification:** Verifies Razorpay signatures server-side using `crypto.timingSafeEqual` and prevents duplicate crediting atomically.
- **Artistic style presets & prompt suggestions:** Users can pick presets (*Photorealistic*, *Digital Art*, *3D Render*, *Anime*, *Cyberpunk*, *Watercolor*) or click quick sample prompts.
- **Saved generation history:** Persists generated artwork metadata in MongoDB with one-click preview reuse and delete support.
- **Transaction history table:** Displays recent credit purchases on the pricing page.
- **Graceful demo fallback mode:** When `CLIPDROP_API` or Razorpay keys are not set (and `ALLOW_DEMO_MODE=true`), the app clearly labels and runs safe SVG preview generation and simulated checkout for easy local testing.
- **Security & UX polish:** Input validation, password visibility toggle, `Authorization: Bearer` header support, CORS allowlist, security headers, centralized error middleware, responsive layouts, and a 404 page.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18 (Vite), Tailwind CSS, Framer Motion, React Router DOM, Axios, Lucide Icons, React Toastify |
| **Backend** | Node.js, Express.js, Mongoose, JWT (`jsonwebtoken`), `bcryptjs`, CORS, `dotenv`, Razorpay SDK |
| **Database** | MongoDB (Atlas or local MongoDB) |
| **AI API** | Clipdrop Text-to-Image API |

---

## Project Structure

```text
web_engineering_lab_project/
├── client/                         # React (Vite) frontend
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   ├── .env.example
│   └── src/
│       ├── assets/assets.js        # Sample SVG artworks, steps, plans, presets
│       ├── components/
│       │   ├── Description.jsx
│       │   ├── Footer.jsx
│       │   ├── GenerateBtn.jsx
│       │   ├── Header.jsx
│       │   ├── Login.jsx
│       │   ├── Navbar.jsx
│       │   ├── Steps.jsx
│       │   └── Testimonials.jsx
│       ├── context/AppContext.jsx  # Auth, credits, history, API calls
│       ├── pages/
│       │   ├── BuyCredit.jsx
│       │   ├── Home.jsx
│       │   ├── NotFound.jsx
│       │   └── Result.jsx
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
├── server/                         # Node.js + Express backend
│   ├── config/
│   │   ├── constants.js            # Plans, free credits, style presets
│   │   └── mongodb.js              # MongoDB connection
│   ├── controllers/
│   │   ├── imageController.js      # Clipdrop API, history, delete
│   │   └── userController.js       # Auth, credits, Razorpay checkout
│   ├── middlewares/
│   │   ├── auth.js                 # JWT auth middleware
│   │   └── errorHandler.js         # 404 & global error handler
│   ├── models/
│   │   ├── imageModel.js
│   │   ├── transactionModel.js
│   │   └── userModel.js
│   ├── routes/
│   │   ├── imageRoutes.js
│   │   └── userRoutes.js
│   ├── utils/demoImage.js          # SVG demo preview generator
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

---

## API Endpoints

### User & Payments (`/api/user`)
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/user/register` | No | Create account (starts with 5 free credits) |
| `POST` | `/api/user/login` | No | Authenticate and receive JWT token |
| `GET` | `/api/user/credits` | JWT | Get credit balance, profile, and recent transactions |
| `GET` | `/api/user/plans` | No | List available credit plans |
| `POST` | `/api/user/pay-razor` | JWT | Create Razorpay order (or demo order if keys unset) |
| `POST` | `/api/user/verify-razor` | JWT | Verify payment signature and add credits atomically |

### Image Generation (`/api/image`)
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/image/generate-image` | JWT | Generate image from prompt + style preset (costs 1 credit) |
| `GET` | `/api/image/history` | JWT | Retrieve user's saved generation history |
| `DELETE` | `/api/image/history/:id` | JWT | Delete an image record from history |

### Health
- `GET /` — API metadata & active demo mode status
- `GET /api/health` — Liveness check

---

## Local Setup Instructions

### Prerequisites
- **Node.js** (v18+ LTS recommended)
- **MongoDB** (local instance or MongoDB Atlas URI)
- *(Optional)* **Clipdrop API key** for live AI image generation
- *(Optional)* **Razorpay Test Keys** for live test checkout

### 1. Backend Setup
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MONGODB_URI, JWT_SECRET, and optional API keys
npm run dev
```

### 2. Frontend Setup
```bash
cd client
npm install
cp .env.example .env
# Ensure VITE_BACKEND_URL=http://localhost:4000
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Security Notes
- Never commit `.env` files containing real secrets (excluded via `.gitignore`).
- Set `ALLOW_DEMO_MODE=false` in production deployments.
