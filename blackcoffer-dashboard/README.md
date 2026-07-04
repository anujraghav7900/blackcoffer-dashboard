# Signal — Blackcoffer Visualization Dashboard

A full-stack data visualization dashboard built for the Blackcoffer internship test assignment.

- **Data:** the 1000 records in `backend/data/jsondata.json` (energy, policy, and sector insights from sources like EIA, WHO, McKinsey, etc.)
- **Database:** MongoDB
- **Backend:** Node.js + Express, reading exclusively from MongoDB
- **Frontend:** React (Vite) + Recharts
- **Visualized fields:** intensity, likelihood, relevance, year, country, topic, region, sector, PEST category
- **Filters:** end year, topic, sector, region, PEST category, source, country

> **Note on scope:** the provided `jsondata.json` does not contain `city` or `swot` fields (verified by inspecting every key across all 1000 records — only `pestle`/PEST is present). Those two filters were intentionally left out rather than faked. This is worth stating explicitly in your submission notes, since the assignment brief mentions them.

---

## 1. Prerequisites

- [Node.js](https://nodejs.org) v18+
- A MongoDB database — either:
  - MongoDB installed locally ([download](https://www.mongodb.com/try/download/community)), or
  - a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster (no local install needed — recommended if you're short on time)

---

## 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
- If using local MongoDB, the default `MONGO_URI` usually works as-is (make sure `mongod` is running).
- If using Atlas, replace `MONGO_URI` with your Atlas connection string (Atlas dashboard → Connect → "Drivers").

Import the JSON data into MongoDB (run once):

```bash
npm run import
```

You should see: `Imported 1000 records into the "records" collection.`

Start the API:

```bash
npm start
```

Visit `http://localhost:5000/api/records` in your browser — you should get back a JSON array. If you see an empty array or connection errors, double check `MONGO_URI` and that you ran `npm run import`.

### Quick test without MongoDB (optional)

If you just want to preview the dashboard before setting up Mongo, set `USE_LOCAL_JSON=true` in `.env` and restart — the API will read directly from `data/jsondata.json`. **Switch it back to `false` before submitting**, since the assignment specifically requires the dashboard to read from MongoDB.

---

## 3. Frontend setup

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`. The dashboard should load charts and filters populated from your API.

If your backend runs on a different host/port, create `frontend/.env`:
```
VITE_API_URL=http://localhost:5000/api/records
```

---

## 4. What's in the dashboard

**KPI strip** (top): total matching records, average intensity, average likelihood, average relevance — all recompute live as you apply filters.

**Charts:**
1. Average intensity by sector (bar)
2. Average likelihood by region (donut)
3. Most discussed topics (bar)
4. Top countries by record count (bar)
5. PEST category mix (donut)
6. Relevance trend over time (area chart — uses end year, falling back to start year or the year extracted from the published date, since most `end_year`/`start_year` values are blank in this dataset)

**Filters (sidebar):** end year, topic, sector, region, PEST category, source, country. Active filters show as removable chips; "Reset all filters" clears everything.

---

## 5. Project structure

```
blackcoffer-dashboard/
├── backend/
│   ├── data/jsondata.json       # source data
│   ├── models/Record.js         # Mongoose schema
│   ├── routes/records.js        # /api/records, /filters, /stats
│   ├── dataStore.js             # Mongo (or local-JSON) query layer
│   ├── importData.js            # one-time import script
│   ├── server.js                # Express entry point
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── SignalStrip.jsx
│   │   │   └── charts/          # one file per chart
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── utils.js             # aggregation helpers for charts
│   │   └── index.css            # design tokens + layout
│   └── index.html
└── README.md
```

---

## 6. Deploying (optional, but strengthens your submission)

- **Backend:** Render or Railway free tier. Set `MONGO_URI` to your Atlas connection string as an environment variable there.
- **Frontend:** Vercel or Netlify. Set `VITE_API_URL` to your deployed backend's `/api/records` URL.
- Update CORS on the backend if you lock it down further (currently open via the `cors` package for simplicity).

---

## 7. Submitting

1. Push this project to a public GitHub repo, **or** zip it (excluding `node_modules`) and upload to Google Drive.
2. Fill out the assignment's Google Form with your repo/Drive link: https://forms.gle/YBV6Xka5WsrPwYsB8
3. In your submission notes, mention:
   - The stack used (Node/Express/MongoDB + React/Vite/Recharts)
   - That `city` and `swot` fields aren't present in the provided dataset, so those filters were omitted
   - A link to your deployed version, if you did deploy it

Good luck with the internship!
