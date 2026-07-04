# 📊 Blackcoffer Visualization Dashboard

A full-stack interactive data visualization dashboard built using the **MERN Stack**. The dashboard analyzes the provided JSON dataset by storing it in **MongoDB** and displaying meaningful insights through interactive charts and filters.

> Developed as part of the Blackcoffer Visualization Dashboard Assignment.

---

# 🚀 Features

- 📈 Interactive Dashboard
- 📊 Multiple Data Visualizations
- 🔍 Dynamic Filtering
- 📱 Responsive UI
- ⚡ Fast REST API using Express.js
- 🗄️ MongoDB Database Integration
- 🎨 Modern Dashboard Interface

---

# 🛠 Tech Stack

## Frontend
- React.js
- Vite
- Recharts
- Axios
- CSS

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

---

# 📂 Project Structure

```
blackcoffer-dashboard/
│
├── backend/
│   ├── data/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── importData.js
│   └── dataStore.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── charts/
│   │   ├── App.jsx
│   │   └── api.js
│   │
│   └── vite.config.js
│
└── README.md
```

---

# 📊 Dashboard Visualizations

The dashboard includes multiple visualizations:

- Average Intensity by Sector
- Average Likelihood by Region
- Most Discussed Topics
- Top Countries by Record Count
- Average Relevance by PEST Category
- Source Distribution
- Intensity Trend
- Region Distribution

---

# 🔍 Available Filters

- End Year
- Topic
- Sector
- Region
- PEST Category
- Source
- Country

All filters work together to dynamically update every chart and KPI.

---

# 📌 Key Performance Indicators (KPIs)

- Total Records Matched
- Average Intensity
- Average Likelihood
- Average Relevance

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/anujraghav7900/blackcoffer-dashboard.git

cd blackcoffer-dashboard
```

---

# Backend Setup

```bash
cd backend

npm install
```

Create `.env`

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/blackcoffer
USE_LOCAL_JSON=false
```

Import dataset into MongoDB

```bash
npm run import
```

Start backend

```bash
npm start
```

Backend runs on

```
http://localhost:5000
```

---

# Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on

```
http://localhost:3000
```

---

# API Endpoints

## Get Records

```
GET /api/records
```

Supports filters:

```
end_year
topic
sector
region
pestle
source
country
```

Example

```
GET /api/records?topic=oil&end_year=2018
```

---

## Get Filter Values

```
GET /api/records/filters
```

---

## Dashboard Statistics

```
GET /api/records/stats
```

---

# MongoDB

The provided `jsondata.json` dataset is imported into MongoDB using:

```bash
npm run import
```

The dashboard reads all data directly from MongoDB through REST APIs.

---

# Development Mode

For quick local testing without MongoDB, the project supports:

```env
USE_LOCAL_JSON=true
```

For the final assignment submission, use:

```env
USE_LOCAL_JSON=false
```

---

# Screenshots

Add screenshots of:

- Dashboard Home
- Filters
- Charts
- API Response

Example:

```
screenshots/
│── dashboard.png
│── filters.png
│── charts.png
```

---

# Future Improvements

- Authentication
- Export Dashboard as PDF
- Dark/Light Theme
- Real-time Dashboard
- Advanced Analytics
- Search Suggestions

---

# Assignment Requirements Covered

- MongoDB Database
- Node.js REST API
- React Dashboard
- Interactive Charts
- Dynamic Filters
- Responsive UI
- Data Visualization
- JSON Data Import
- Dashboard KPIs

---

# Author

**Anuj Raghav**

B.Tech Computer Science Engineering

GitHub

https://github.com/anujraghav7900

Email

anujraghav7900@gmail.com

---

# License

This project was developed for the **Blackcoffer Visualization Dashboard Assignment** and is intended for educational purposes.
