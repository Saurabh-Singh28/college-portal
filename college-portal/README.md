# College Portal (scaffold)

This repository contains a starter scaffold for a Government Polytechnic Institute portal.

Services:
- backend: Node.js + Express + MongoDB (REST API, JWT auth)
- frontend: React + Vite + Tailwind
- microservice: FastAPI for results/analytics

Quick start (backend):
1. cd backend
2. npm install
3. copy .env.example to .env and set MONGO_URI and JWT_SECRET
4. npm run dev

Quick start (frontend):
1. cd frontend
2. npm install
3. npm run dev

Microservice:
1. cd microservice
2. pip install -r requirements.txt
3. uvicorn main:app --reload
