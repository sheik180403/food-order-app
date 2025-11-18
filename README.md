# Project Name

A full-stack web application with a **React frontend** and **Node.js/Express backend**.  
This documentation explains the project structure, setup, environment variables, and development workflow.

---

## 📁 Directory Structure

root/
├── frontend/ # React application
├── backend/ # Node.js + Express + MongoDB API
└── README.md # Root documentation

---

## 🚀 Getting Started

Follow these steps to set up both frontend and backend on your local machine.

### 1️⃣ Clone the Repository

⚙️ Prerequisites

    -- Node.js (v18+ recommended)

    -- npm or yarn

    -- MongoDB (local or cloud like MongoDB Atlas)

📦 Install Dependencies

    Frontend:
        -- cd frontend
        -- npm install

    Backend:
        -- cd backend
        -- npm install

▶️ Run the Project

    Start Frontend:
        -- cd frontend
        -- npm run dev

    Start Backend:
        -- cd backend
        -- npm start

## 🔐 Environment Variables

Create a .env file inside both frontend and backend folders.

# Frontend .env

VITE_BACKEND_URL=(backend-url)/api/

# Backend .env

MONGO_URL=(MongoDB connection string (local or Atlas))

PORT=(Server port (default: 5000))

JWT_SECRETE_KEY=(JWT secret for signing authentication tokens)

CLOUDINARY_CLOUD_NAME=(Cloudinary credentials for image uploads)
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

STRIPE_SECRET_KEY=(Stripe secret key for payment processing)

STRIPE_WEBHOOK_SECRET=(Stripe webhook secret for verifying webhook signatures)

BASE_URL=(Base URL of your frontend (e.g., https://yourdomain.com))

SENDGRID_API_KEY=(SendGrid API key for sending transactional emails (OTP, order updates, etc.))

FROM_EMAIL=(The email address that sends outgoing emails)

CONTACT_NUMBER=(Mobile number used for support, order contact, or OTP delivery (if needed))

⭐ Project Features

This project includes a complete full-stack architecture with both admin and customer-side features.
Below is a detailed breakdown of the system capabilities.

### 📦 Backend Features (Node.js + Express + MongoDB)

1. User Authentication

   JWT-based login / signup

   Secure token handling

   Hashed passwords

2. Order Management

   Create, update, delete orders

   Assign order statuses: Preparing, In-progress, Out-for-delivery, Delivered, Cancelled

   Search + filter orders

   Track orders using Order ID

3. Product / Cake Management

   Add/edit/delete cake details

   Manage size, flavor, decoration, preferences

4. Image & File Uploads

   Cloudinary integration

   Optimized image storage

   Automatic URL retrieval

5. Payment Integration

   Stripe payment gateway

   Secure payment processing

   Stripe Webhooks → auto-update payment status

   Payment receipt email to customer

6. Email Notifications

   SendGrid integration

   OTP emails

   Order confirmation emails

   Admin notifications

7. Admin Analytics

   Total Orders

   Delivered Orders

   In-progress Orders

   Cancelled Orders

   Total Revenue

### 🎨 Frontend Features (React)

1. Admin Dashboard

   Live stats & analytics

   Order management view

   View order details

   Search & filter

2. Multi-Language Support

   English + Arabic

   Controlled by i18next

   Full RTL support

3. Responsive UI

   Mobile + tablet + desktop optimized

   Smooth UX for orders & payments

4. Customer Order Tracking

   Enter Order ID

   View complete order status

   Timeline/Status updates
