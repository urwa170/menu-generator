# AI Restaurant Menu Generator

A web application that helps restaurant owners create professional digital menus quickly.

## Features
- Form to input restaurant name, cuisine type, and food categories
- Automatic menu generation with dish names, descriptions, and prices
- Customizable menu sections (Starters, Main Course, Desserts, Drinks)
- Beautiful design with food icons
- Downloadable PDF menu
- Modern, clean, mobile-friendly interface

## Project Structure
```
AI-Restaurant-Menu-Generator/
├── package.json          # Root package with dev concurrency
├── server/               # Backend API
│   ├── package.json
│   ├── server.js
│   └── data/
│       └── menuTemplates.json
├── client/               # Frontend React app
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── services/api.js
│       └── components/
│           ├── RestaurantForm.jsx
│           ├── MenuDisplay.jsx
│           ├── MenuSection.jsx
│           └── PDFDownloader.jsx
```

## API Endpoints
- `POST /api/generate-menu` - Generate menu from form data
- `GET /api/menu-templates` - Fetch menu templates
- `POST /api/download-pdf` - Generate PDF from menu data

## Tech Stack
- Frontend: React 18, Vite, Tailwind CSS, lucide-react
- Backend: Node.js, Express.js, cors
- PDF: jsPDF, html2canvas

## 🚀 Deployment

### Deploy to Vercel + Render

**1. Frontend to Vercel:**
```bash
# Push to GitHub, then connect at https://vercel.com/new
```

**2. Backend to Render:**
```bash
# Push to GitHub, then:
# 1. Go to https://render.com
# 2. New → Web Service
# 3. Select this repo → Choose "server/" directory
# 4. Build Command: `npm install`
# 5. Start Command: `node server.js` (or `npm start`)
```

**3. Set Environment Variables on Render:**
```
ALLOWED_ORIGINS=https://your-vercel-app.vercel.app
NODE_ENV=production
PORT=5001
```

**4. Update Frontend API URL (if needed):**
The frontend uses relative paths (`/api`), so it should work automatically.

### Quick Preview
- Local development: `http://localhost:3002` (frontend) → proxies to `http://localhost:5001` (backend)
- After deployment: Both will be on their respective cloud URLs