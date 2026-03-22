# 🏥 MedCart – Online Medicine E-Commerce Application

MedCart is a full-stack online pharmacy platform that allows users to browse medicines, upload prescriptions, manage carts, and place orders securely. It also includes an admin system for managing inventory and orders.

---

## 🚀 Features

- **Modern UI/UX**: Beautifully designed responsive frontend using React, Vite, and Tailwind CSS.
- **Medicine Catalog**: Securely browse and filter a wide range of medicines with detailed specifications and visually engaging image grids.
- **Robust Authentication**: Fully featured User and Admin login system built with JWT and bcrypt.
- **Cart Management**: Fast and persistent shopping cart powered by Zustand.
- **Admin Dashboard**: Dedicated portal for administrators to manage the medicine inventory and track overall app health.
- **Robust Database**: Relational data modeling using Prisma ORM connected to a PostgreSQL database.
  
---

## 🛠 Tech Stack

### Frontend
- **Framework**: React 18, Vite
- **Routing**: React Router
- **Styling**: Tailwind CSS & shadcn/ui components
- **State Management**: Zustand
- **Icons**: Lucide React

### Backend
- **Server**: Node.js with Express
- **Database ORM**: Prisma
- **Database**: PostgreSQL
- **Authentication**: JSON Web Tokens (JWT) & bcrypt

---

### 📁 Project Structure
```
medcart/
│
├── client/        # Frontend (React + Vite)
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/        # Backend (Node + Express)
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── prisma/
│   ├── uploads/
│   └── package.json
└── README.md
```

---

### 🔐 Security
* Password hashing using bcrypt
* JWT-based authentication
* Protected routes
* Role-based access (User/Admin)
* Input validation

---

### 🎨 UI Highlights
* Clean modern pharmacy UI (similar to Tata 1mg / PharmEasy)
* Fully responsive design
* Product cards with images
* Navbar with cart & login
* Admin dashboard layout

---

### 🚀 Future Enhancements
* Online payment integration (Razorpay / Stripe)
* AI-based medicine recommendations
* Real-time order tracking
* Mobile app version

---

### 📌 Limitations
* No payment gateway (currently)
* Limited analytics for admin
* No delivery tracking system

---

## 📦 Getting Started

### Prerequisites

Ensure you have the following installed on your local machine:
- Node.js (v16.0 or higher)
- PostgreSQL

### Installation

1. **Clone the repository** (if applicable) and navigate to the project directory:
   ```bash
   cd well-being-market-main
   ```

2. **Install Frontend Dependencies:**
   ```bash
   npm install
   ```

3. **Install Backend Dependencies:**
   ```bash
   cd server
   npm install
   ```

### Configuration

1. **Environment Variables**: 
   Create a `.env` file in the `server` directory and configure your PostgreSQL database connection and JWT Secret:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/medcart"
   JWT_SECRET="your_secure_secret"
   PORT=5000
   ```

2. **Database Setup**:
   Initialize your Prisma database and seed it with initial medicine records:
   ```bash
   cd server
   npx prisma generate
   npx prisma db push
   npx ts-node src/seed.ts  # Generates 12 default medicines & local images
   ```

## ⚡ Running the App Locally

To start the application, you'll need to run both the frontend and backend servers simultaneously.

1. **Start the Backend Server (Express/Node):**
   ```bash
   cd server
   npm run dev
   ```
   *The server will run at `http://localhost:5000`*

2. **Start the Frontend Server (Vite):**
   Open a new terminal window:
   ```bash
   cd well-being-market-main
   npm run dev
   ```
   *The frontend will run at `http://localhost:8080`, and API requests will be proxied automatically.*

---

## ✨ Contact & Acknowledgements
Built for showcasing a fast, production-ready, local-first E-commerce healthcare platform.

--- 

🧑‍💻 Author

Developed by Dannaram Videeksha
