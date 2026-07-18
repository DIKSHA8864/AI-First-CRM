# 🧠 AI First CRM

> AI-Powered Healthcare Customer Relationship Management (CRM) System for Medical Representatives

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-green?logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.12-yellow?logo=python)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue?logo=postgresql)
![LangGraph](https://img.shields.io/badge/LangGraph-AI-purple)
![License](https://img.shields.io/badge/License-MIT-success)

---

# 📖 Overview

AI First CRM is an intelligent Healthcare Customer Relationship Management system built for Medical Representatives. It combines traditional CRM functionality with AI-powered insights to simplify doctor interaction management, automate follow-up recommendations, and provide meaningful analytics.

Instead of manually maintaining records, the application generates AI summaries, tracks interaction history, and helps representatives make informed decisions.

---

# 🚀 Key Features

### 👨‍⚕️ Healthcare Professional Management
- Manage doctor profiles
- Store hospital information
- Track interaction history
- View complete engagement timeline

### 📝 Interaction Management
- Log new interactions
- Meeting
- Call
- Email
- Follow-up

### 🤖 AI Assistant
- AI-generated interaction summaries
- Doctor sentiment analysis
- Follow-up recommendations
- Intelligent healthcare insights

### 📊 Dashboard Analytics
- Total interactions
- Today's interactions
- Pending follow-ups
- Total HCP count
- Monthly trends
- Interaction type analysis
- Top HCP engagement

### 📈 Interactive Charts
- Bar Charts
- Line Charts
- Dynamic analytics
- Real-time dashboard updates

### 🔍 HCP Profile
- Complete interaction timeline
- AI summaries
- Doctor engagement history
- Follow-up information

---

# 🏗️ System Architecture

```
                 React Frontend
                        │
                        │ REST API
                        ▼
                 FastAPI Backend
                        │
        ┌───────────────┴───────────────┐
        │                               │
        ▼                               ▼
   PostgreSQL Database            LangGraph AI Agent
                                        │
                                        ▼
                                  Large Language Model
```

---

# 💻 Tech Stack

## Frontend

- React.js
- Tailwind CSS
- Material UI
- Axios
- React Router
- Recharts
- Lucide Icons

---

## Backend

- FastAPI
- Python
- SQLAlchemy
- Pydantic
- Uvicorn

---

## Database

- PostgreSQL

---

## AI Technologies

- LangGraph
- LLM Integration
- Prompt Engineering
- AI Workflow

---

# 📂 Project Structure

```
AI-First-CRM
│
├── backend
│   ├── app
│   │   ├── agent
│   │   ├── routers
│   │   ├── models.py
│   │   ├── database.py
│   │   ├── main.py
│   │   └── dashboard.py
│   │
│   ├── requirements.txt
│   └── .env
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── routes
│   │   ├── redux
│   │   └── App.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── .gitignore
```

---

# ✨ Main Modules

## 🔐 Login

Secure authentication for accessing CRM.

---

## 📊 Dashboard

Displays

- Total Interactions
- Today's Activity
- Pending Follow-ups
- Total HCPs
- AI Insights
- Monthly Trends
- Interaction Analytics

---

## 📝 Log Interaction

Medical representatives can

- Select HCP
- Select interaction type
- Enter discussion notes
- Generate AI Summary
- Save interaction

---

## 🤖 AI Summary

The AI automatically generates

- Interaction Summary
- Doctor Interest
- Sentiment Analysis
- Recommended Follow-up Actions

---

## 👨‍⚕️ HCP Profile

Complete doctor history including

- Timeline
- Notes
- AI Summary
- Previous discussions
- Follow-up actions

---

# 📡 API Endpoints

## Dashboard

```
GET /dashboard/stats
GET /dashboard/recent-interactions
GET /dashboard/monthly-trend
GET /dashboard/top-hcps
GET /dashboard/interaction-types
```

---

## Interactions

```
POST /interaction/log
GET /interaction/list
GET /interaction/hcp/{name}
```

---

## AI

```
POST /ai/chat
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/AI-First-CRM.git
```

---

## Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend runs at

```
http://localhost:8000
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

# 📷 Screenshots

Add screenshots here after uploading.

### Login

```
/screenshots/login.png
```

---

### Dashboard

```
/screenshots/dashboard.png
```

---

### Log Interaction

```
/screenshots/log-interaction.png
```

---

### HCP Profile

```
/screenshots/hcp-profile.png
```

---

# 🔮 Future Enhancements

- JWT Authentication
- Role-Based Access Control
- AI Voice Assistant
- Automatic Meeting Scheduling
- Email Integration
- WhatsApp Notifications
- Mobile Application
- Predictive Analytics
- Drug Recommendation Engine
- Multi-user Support

---

# 🎯 Learning Outcomes

This project demonstrates

- Full Stack Development
- FastAPI APIs
- React Development
- PostgreSQL Integration
- SQLAlchemy ORM
- AI Workflow Integration
- LangGraph
- Dashboard Design
- REST API Development
- Healthcare CRM Architecture

---

# 👩‍💻 Developed By

**Diksha Kumari**

B.Tech Computer Science Engineering (Artificial Intelligence)

Healthcare AI | Full Stack Development | Machine Learning

---

# 📜 License

This project is developed for educational and portfolio purposes.

MIT License.

---

⭐ If you found this project useful, consider giving it a star!