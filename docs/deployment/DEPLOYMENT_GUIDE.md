# Deployment Guide

## Prerequisites
- Node.js 20+
- MongoDB (Atlas/local)
- Process manager (PM2/systemd) for server

## Environment Variables

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/student_tools_assistant
OPENAI_API_KEY=your_openai_api_key
STORAGE_MODE=local
NODE_ENV=production
```

## Local Deployment Steps

1. Install dependencies
```bash
npm run install:all
```

2. Build frontend
```bash
npm run build
```

3. Start backend
```bash
npm --prefix server run start
```

## Cloud Deployment (Suggested)

### Option A: Vercel + Render + MongoDB Atlas
- Frontend on Vercel
- Backend on Render Web Service
- Database on MongoDB Atlas
- Configure `VITE_API_BASE_URL` in frontend environment

### Option B: Single VPS
- Serve React build with Nginx
- Run Node API with PM2
- Use MongoDB Atlas or local Mongo
- Mount persistent `/server/uploads`

## CI/CD Outline
- Trigger on `main` branch
- Install dependencies
- Run build and tests
- Deploy server and client artifacts

## Post-Deployment Checklist
- Verify `/health`
- Verify file uploads and downloads
- Verify AI endpoint fallback behavior
- Verify CORS and environment config
