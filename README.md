# Harsh Pathak — Portfolio

**Live website: [harshpathak.vercel.app](https://harshpathak.vercel.app)**

Personal portfolio of Harsh Pathak, an AI and Machine Learning Engineer based in New Delhi, India. B.Tech (Artificial Intelligence and Machine Learning), GGSIPU, 2024–2028, CGPA 9.48.

## About

This site presents my work the way I want it seen: a large grey hero with my photo and scrolling name, a short intro, my featured projects with live demos, an animated skills section, and simple ways to reach me. Everything on the site — projects, skills, experience, education and certifications — comes from my resume.

## Features

- Grey hero section with photo cutout, scrolling name banner and live local time for New Delhi
- Cursor trail: a thin line follows the mouse, forms curves along its path and fades away behind it
- Animated skills section — 01 Languages, 02 Frontend, 03 Backend and AI, 04 Tools and Platforms
- Projects page with category filters and links to GitHub code and live demos
- Resume button that opens my resume directly from the top bar
- Page loader with greetings, smooth scrolling and page transition animations
- Fully responsive, with the trail and heavy effects turned off on touch devices

## Pages

- **Home** — hero, intro, featured projects, skills and certifications
- **Projects** — Caption AI, Deepfake Detection (CNN) and ArogyaCare, with code and live links
- **About** — my story, experience, education and certifications
- **Contact** — email, LinkedIn and GitHub

## Featured Projects

1. **Caption AI** — automatic Roman Hinglish captions for videos, with a FastAPI backend and Gemini or Whisper transcription
   Code: https://github.com/Harsh10172005/caption-ai · Live: https://caption-ai-ukit.onrender.com
2. **Deepfake Detection — CNN** — EfficientNet-B0 model for face-swap deepfake detection, fine-tuned and honestly evaluated on Celeb-DF v2
   Code: https://github.com/Harsh10172005/Deepfake-Detection-CNN · Live: https://deepfake-detection-cnn.onrender.com
3. **ArogyaCare** — AI-powered digital healthcare platform
   Code: https://github.com/Harsh10172005/ArogyaCare · Live: https://arogya-care-onmw.vercel.app

## Tech Stack

React 18, Vite, React Router, Lenis (smooth scrolling), plain CSS. Deployed on Vercel.

## Run Locally

```
npm install
npm run dev
```

Production build:

```
npm run build
npm run preview
```

## Deployment

The site is deployed on Vercel from this repository. The Vercel project name is `harshpathak`, which gives the production address **https://harshpathak.vercel.app**. A `vercel.json` rewrite sends every route to `index.html` so page links like /about and /work open directly.

## Contact

- Email: hp238413@gmail.com
- LinkedIn: https://www.linkedin.com/in/harsh-pathak-6a78a4320
- GitHub: https://github.com/Harsh10172005

---

Base template forked from Aadarsh Rai's open-source portfolio and fully customised — content, photos, colours, navigation, skills section and the cursor trail are my own.
