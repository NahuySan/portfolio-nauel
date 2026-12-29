# Nahuel Sánchez — Portfolio

Source code for my personal portfolio, built to showcase web development, automation workflows, and engineering projects. Structured as a monorepo separating the React frontend, the serverless contact API, and local Python asset-processing scripts.

Live site: [nahuelsan.com](https://nahuelsan.com)

---

## Features

- **Bilingual (ES/EN):** Full Spanish and English support handled through React Context.
- **Automated Asset Pipeline:** A Python script hooked into the `dev` and `build` scripts optimizes gallery images to `.webp`, detects orientation, and regenerates the JSON index consumed by the frontend.
- **Adaptive Hero:** Interactive 3D banner built with `react-three-fiber` and `drei` on desktop, paired with a lightweight layout on mobile.
- **Serverless Contact API:** Express endpoint deployed on Vercel with Helmet security headers, rate limiting, and Nodemailer delivery.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, TypeScript, Tailwind CSS, Motion, React Three Fiber |
| **Backend (API)** | Node.js, Express, Nodemailer, Helmet, Vercel Serverless Functions |
| **Automation** | Python, Pillow (PIL) |
| **Deployment** | Vercel |

---

## Project Structure

```text
portfolio-nauel/
├── api/        # Express API for the contact form (Vercel Serverless)
├── client/     # React + Vite frontend
├── scripts/    # Python scripts for image optimization and indexing
└── README.md
```

---

## Local Setup

Requires **Node.js** (v18+) and **Python** (v3.8+).

### 1. Clone the repository

```bash
git clone [https://github.com/NahuySan/portfolio-nauel.git](https://github.com/NahuySan/portfolio-nauel.git)
cd portfolio-nauel
```

### 2. Backend (API)

Needed only if you want to run the contact form locally. By default, the frontend points to the production endpoint.

```bash
cd api
npm install
```

Create a `.env` file inside `/api`:

```env
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

> If you use Gmail, generate an App Password from your Google Account security settings instead of using your main password.

To run the API locally:

```bash
npm run dev
```

*(Update the endpoint URL in the frontend if you want to test against the local server.)*

### 3. Python environment

Required the first time so the asset pipeline can run:

```bash
cd ../scripts
python -m venv venv

# Linux / macOS
source venv/bin/activate

# Windows
.\venv\Scripts\activate

pip install -r requirements.txt
```

### 4. Frontend

```bash
cd ../client
npm install
npm run dev
```

Running `npm run dev` executes the Python sync script first and then starts the Vite dev server at `http://localhost:5173`.

---

## Asset Optimization Pipeline

Gallery assets are processed automatically to avoid manual resizing and JSON editing:

1. Drop `.jpg` or `.png` files into a category folder inside `client/public/photography/`:

```text
client/public/photography/
├── Arquitectura/
├── Naturaleza/
└── NewCategory/
    └── sample.jpg
```

2. Run `npm run dev` or `npm run build` from `/client`. The `scripts/sync_photos.py` script will:
   - Scan for new images.
   - Generate a compressed `.webp` copy if one does not exist.
   - Detect image orientation (portrait/landscape).
   - Rebuild `client/src/data/photos.json` with the updated metadata.

---

## Deployment

Configured for **Vercel**:

- `/client` builds and deploys as a static Vite application.
- `/api` deploys as a Node.js Serverless Function using `api/vercel.json`.

---

## License

MIT License.

Nahuel Sánchez — Web Development & Automation | Misiones, Argentina