# Ideathon Idea Bank Portal

A professional full-stack web application designed for browsing and managing project ideas for a college Ideathon event.

## Features

- **Public Access**: Browse ideas, search, filter by category/difficulty.
- **Admin Dashboard**: Secure login to add, edit, delete ideas.
- **REST API**: Backend built with Express.js and MongoDB.
- **Modern UI**: React (Next.js) + Tailwind CSS with responsive design.

## Tech Stack

- **Frontend**: Next.js (App Router), Tailwind CSS
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Authentication**: JWT, bcrypt

## Prerequisites

- Node.js installed
- MongoDB installed or MongoDB Atlas account

## Setup Instructions

### 1. Backend Setup

1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Update `MONGO_URI` and `JWT_SECRET` with your values.
4. Start the server:
   ```bash
   npm run dev
   ```
   Server runs on http://localhost:5000 by default.

### 2. Frontend Setup

1. Navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env.local` file:
   ```bash
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```
4. Start the frontend:
   ```bash
   npm run dev
   ```
   frontend runs on http://localhost:3001 by default.

## API Endpoints

- **GET /api/ideas**: Get all ideas
- **POST /api/users/login**: Admin login
- **POST /api/ideas**: Create new idea (Admin only)
- **PUT /api/ideas/:id**: Update idea (Admin only)
- **DELETE /api/ideas/:id**: Delete idea (Admin only)

## Default Admin

To create the first admin user, you can use the newly created seeder script:
   ```bash
   node seeder.js
   ```
   **Default Credentials:**
   - **Email:** `admin@example.com`
   - **Password:** `adminpassword`
