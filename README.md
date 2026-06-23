# 🧵 Khushi Sewing Centre

A beautiful, colorful React + Tailwind CSS website for Khushi Sewing Centre — a boutique and stitching classes business in Delhi.

## 🚀 How to Run

### Step 1 — Install Node.js
Download from https://nodejs.org (choose LTS version)

### Step 2 — Install dependencies
Open terminal in the project folder and run:
```bash
npm install
npm install -D tailwindcss postcss autoprefixer
```

### Step 3 — Start the website
```bash
npm start
```

Your website opens at **http://localhost:3000** 🎉

### Step 4 — Build for production (to host online)
```bash
npm run build
```
Upload the `build/` folder to any web host.

---

## 📁 Project Structure

```
khushi-sewing-centre/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx      ← Navigation bar
│   │   ├── Home.jsx        ← Home page
│   │   ├── Services.jsx    ← Services page
│   │   ├── Gallery.jsx     ← Gallery page
│   │   ├── Classes.jsx     ← Stitching classes page
│   │   ├── Contact.jsx     ← Contact form page
│   │   └── Footer.jsx      ← Footer
│   ├── App.jsx             ← Main app + routing
│   ├── index.js            ← Entry point
│   └── index.css           ← Global styles + Tailwind
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## ✏️ How to Customize

| What to change | Where to edit |
|---|---|
| Business name, address, phone | `Footer.jsx` and `Contact.jsx` |
| Prices | `Services.jsx` and `Classes.jsx` |
| Gallery photos | Replace emoji in `Gallery.jsx` with `<img>` tags |
| Colors/theme | `index.css` (gradient-text, hero-bg) |
| Add more pages | Create new component in `src/components/` |

---

## 🎨 Pages Included

- **Home** — Hero, stats, why choose us, CTA banner
- **Services** — Suits, Blouses, Dresses, Bridal Wear with prices & features
- **Gallery** — Filterable gallery with category tabs
- **Classes** — Basic & Advanced courses, perks, free demo offer
- **Contact** — Working form, address, WhatsApp button

---

Made with 🧵 & ❤️ for Khushi Sewing Centre, Delhi
