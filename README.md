# ⚡ Power Outage Information System

A modern web application that helps citizens check real-time power outage information, affected areas, outage reasons, and estimated restoration times without calling the electricity support center.

---

## 🌐 Live Demo

🔗 **Live Website:** https://power-outage-system.onrender.com

---

## 📖 Project Overview

During monsoon seasons, power outages frequently occur due to tree falls, technical faults, maintenance work, or weather conditions.

When electricity goes out, hundreds of citizens often call the electricity department simultaneously to ask:

- Why is the power out?
- Which areas are affected?
- When will power be restored?

This creates unnecessary pressure on customer support and delays communication.

This project aims to solve that problem by providing a centralized platform where technicians can update outage information and citizens can view live outage details instantly.

---

# 🚀 Features

## 👨‍🔧 Technician Portal

- Login as Technician
- Report new power outages
- Add affected location
- Enter outage reason
- Set estimated restoration time
- Update outage status
- Manage outage reports

---

## 👥 Public Portal

- View active power outages
- Search affected locations
- Check outage reason
- View expected restoration time
- Clean and responsive interface
- Mobile-friendly design

---

# 🛠 Tech Stack

### Frontend

- React.js
- Vite
- Tailwind CSS

### DevOps

- Docker
- Docker Hub
- GitHub
- GitHub Actions
- Render
- Nginx

---

# 🏗 Project Architecture

```
                    Developer
                        │
                VS Code (Windows)
                        │
                  git add .
                  git commit
                  git push
                        │
                        ▼
                GitHub Repository
                        │
                        ▼
              GitHub Actions (CI/CD)
                        │
        ┌───────────────┼────────────────┐
        │               │                │
        ▼               ▼                ▼
 Checkout Code    Install Node.js    npm Install
                        │
                        ▼
                 Build React App
                        │
                        ▼
              Build Docker Image
                        │
                        ▼
            Login to Docker Hub
                        │
                        ▼
             Push Docker Image
                        │
                        ▼
          Trigger Render Deployment
                        │
                        ▼
                Render Cloud
                        │
                        ▼
               🌍 Live Website
```

---

# ⚙ CI/CD Pipeline

Whenever code is pushed to the **main** branch:

```
git push
      │
      ▼
GitHub Actions Triggered
      │
      ▼
Checkout Repository
      │
      ▼
Setup Node.js
      │
      ▼
Install Dependencies
      │
      ▼
Build React Application
      │
      ▼
Build Docker Image
      │
      ▼
Login to Docker Hub
      │
      ▼
Push Docker Image
      │
      ▼
Trigger Render Deployment
      │
      ▼
Website Updated Automatically
```

---

# 📂 Project Structure

```
power-outage-system/

├── .github/
│   └── workflows/
│       └── ci.yml
│
├── public/
├── src/
│
├── Dockerfile
├── .dockerignore
├── package.json
├── package-lock.json
├── vite.config.js
├── tailwind.config.js
├── README.md
```

---

# 🐳 Docker

This project uses a **multi-stage Docker build**.

### Stage 1

- Node.js
- Install dependencies
- Build React application

### Stage 2

- Nginx
- Serve production build
- Lightweight production image

---

# ☁ Deployment

The application is deployed using:

- Docker
- Docker Hub
- GitHub Actions
- Render

Every successful push automatically builds and deploys the latest version.

---

# 💻 Run Locally

## Clone Repository

```bash
git clone https://github.com/JenishRai-Devops/power-outage-system.git
```
