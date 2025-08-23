# 🏨 Quick Stay - Hotel Booking Platform

Quick Stay is a **hotel booking web application** where users can search and book rooms, and hotel owners can list and manage their hotels/rooms.  
It features secure authentication, room management, bookings, and availability toggling.

---

## 🚀 Project Overview

- Users can browse available hotels and rooms.  
- Hotel owners can add hotels, upload images (via Cloudinary), and manage room availability.  
- Secure **Clerk Authentication** for login/signup.  
- Booking system with check-in/check-out dates, pricing, and cancellation.  
- API built with **Node.js, Express.js, MongoDB, and Mongoose**.  
- Frontend with **React.js + Vite**.  
- Image uploads managed using **Multer + Cloudinary**.  

---

## 🛠️ Tech Stack Used

### **Frontend**
- React.js (Vite)
- React Router DOM
- Tailwind CSS
- Axios

### **Backend**
- Node.js
- Express.js
- MongoDB + Mongoose
- Clerk (Authentication)
- Multer + Cloudinary (Image uploads)
- CORS

### **Deployment**
- Vercel (Frontend + Backend)
- MongoDB Atlas (Database)
- Cloudinary (Image Storage)

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository
```bash
git clone https://github.com/Satyam-2003/quick-stay.git
cd quick-stay
```
## Backend Setup
```
cd backend
npm install
```
### Create .env file in backend:
```
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLERK_SECRET_KEY=your_clerk_secret
```
###Run backend server:
```
npm run dev
```
## Frontend Setup
```
cd frontend
npm install
```
### Create .env file in frontend:
```
VITE_BACKEND_URL=http://localhost:5000
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```
### Run frontend server:
```
npm run dev
```
## Access the App
```
Frontend: http://localhost:5173

Backend API: http://localhost:5000
```
