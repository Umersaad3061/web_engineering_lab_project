# Imagify — Full-Stack AI Text-to-Image Generator (MERN SaaS)

**Student:** Umar Saad  
**Registration Number:** BSE241062  
**Repository:** https://github.com/Umersaad3061/web_engineering_lab_project.git

A full-stack AI Text-to-Image SaaS web application built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js), inspired by the GreatStack *Imagify* tutorial and refined with improved security, validation, prompt history, style presets, and responsive UI polish.

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, Framer Motion, React Router DOM, Axios, React Toastify
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT, bcryptjs, CORS, dotenv
- **AI Generation:** Clipdrop Text-to-Image API (with graceful local SVG preview fallback when no key is configured)
- **Payments:** Razorpay Checkout & HMAC-SHA256 verification (with explicit test/demo fallback mode when keys are absent)

## Project Structure
```text
web_engineering_lab_project/
├── client/          # React (Vite) + Tailwind CSS frontend
├── server/          # Node.js + Express + MongoDB backend
├── .gitignore
└── README.md
```

## Setup (Quick Start)
1. Copy `server/.env.example` to `server/.env` and fill in your keys.
2. Copy `client/.env.example` to `client/.env` and set `VITE_BACKEND_URL`.
3. Install dependencies and run both `server` and `client`.

Full setup instructions and API documentation will be updated as modules are completed.
