# 📊 Blackcoffer Visualization Dashboard

A full-stack interactive data visualization dashboard built using the **MERN Stack**. The dashboard analyzes the provided JSON dataset by storing it in **MongoDB** and presenting meaningful insights through interactive charts and filters.

> Developed as part of the Blackcoffer Visualization Dashboard Assignment.

---

# 🚀 Features

- Interactive Dashboard
- Multiple Data Visualizations
- Dynamic Filtering
- Responsive User Interface
- RESTful API using Express.js
- MongoDB Database Integration
- Interactive Charts and KPIs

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

```text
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

All filters dynamically update the dashboard charts and KPI cards.

---

# 📌 Dashboard KPIs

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

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/blackcoffer
USE_LOCAL_JSON=false
```

Import the dataset into MongoDB:

```bash
npm run import
```

Start the backend:

```bash
npm start
```

Backend runs on:

```
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:3000
```

---

# 🔗 API Endpoints

### Get Records

```
GET /api/records
```

Supported query parameters:

- `end_year`
- `topic`
- `sector`
- `region`
- `pestle`
- `source`
- `country`

Example:

```
GET /api/records?topic=oil&end_year=2018
```

### Get Filter Values

```
GET /api/records/filters
```

### Get Dashboard Statistics

```
GET /api/records/stats
```

---

# 🗄️ Database

The provided `jsondata.json` dataset is imported into MongoDB using:

```bash
npm run import
```

The backend reads data directly from MongoDB through REST APIs.

For development purposes, the project also supports reading data directly from the JSON file by setting:

```env
USE_LOCAL_JSON=true
```

For the final submission, keep:

```env
USE_LOCAL_JSON=false
```

---

# 📷 Dashboard Preview

Add screenshots here.

Example:

```text
screenshots/
├── dashboard.png
├── filters.png
└── charts.png
```

---

# 👨‍💻 Author

**Anuj Raghav**

B.Tech Computer Science Engineering

**GitHub:** https://github.com/anujraghav7900

**Email:** anujraghav7900@gmail.com

---

# 📄 License

This project was developed for educational purposes as part of the Blackcoffer Visualization Dashboard Assignment.
