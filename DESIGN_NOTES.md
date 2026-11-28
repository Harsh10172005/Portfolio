# Harsh Portfolio — design requirements (from Harsh, 2026-11-28)
Base: fork of Aadarshrai1801/Portfolio (React + Vite), customized to Harsh's resume.
Mukesh (mukeshdevx.vercel.app) screenshot requirements:
- Hero colour: grey background (#999D9E, template --color-gray) with white text, big scrolling name, "Located in New Delhi, India" pill, globe icon.
- Navbar (top bar): © Code by Harsh | Home, About, Projects, Contact, Resume — Resume opens Harsh's Google Drive resume link.
- Animated numbered Skills section on Home: 01 Languages, 02 Frontend, 03 Backend & AI, 04 Tools & Platforms (reveal animation).
- Hero photo: currently HP monogram placeholder — replace with Harsh's own cutout photo when he provides one.
- Fixed 2026-11-28 (pre-push check): footer + Contact page showed the template author's phone (+91 8434501384) — now Harsh's +91 9142867164; contact form's hardcoded Formspree ID belonged to the template author, so it was removed — form now shows "email directly at hp238413@gmail.com" until Harsh adds his own free Formspree ID in VITE_FORMSPREE_ID (see .env.example). Build re-verified passing after both fixes.
- Fork status 2026-11-28 ~19:05 IST: Harsh10172005/Portfolio does not exist yet (404) — GitHub SMS code had not arrived; fork + push + Vercel deploy still pending.
