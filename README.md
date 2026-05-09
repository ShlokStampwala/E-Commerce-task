# SmartCart — Full Stack E-Commerce Platform

<div align="center">

<img src="./client/asssets/logo.png" width="120" alt="SmartCart Logo"/>

# 🛒 SmartCart

### Modern Full Stack E-Commerce Website

Built using Node.js, Express.js, MongoDB & Vanilla JavaScript

<br>

![HTML](https://img.shields.io/badge/HTML-5-orange?style=for-the-badge)
![CSS](https://img.shields.io/badge/CSS-3-blue?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green?style=for-the-badge)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-darkgreen?style=for-the-badge)

</div>

---

# ✨ Overview

SmartCart is a modern full-stack e-commerce platform developed as part of the CodeAlpha Full Stack Development Internship.

The platform provides a complete shopping experience including authentication, product browsing, cart management, order processing, and an admin dashboard.

This project demonstrates complete frontend + backend integration using REST APIs and MongoDB.

---

# 🚀 Features

# 👤 User Features

- User Registration
- Secure Login System
- JWT Authentication
- Browse Products
- Add to Cart
- Update Cart Quantity
- Remove Products from Cart
- Place Orders
- View Order History
- Responsive UI
- Dark / Light Mode
- Toast Notifications

---

# 👑 Admin Features

- Admin Authentication
- Add Products
- Delete Products
- Inventory Management
- Product Control Dashboard

---

# 🛠️ Tech Stack

## Frontend
- HTML5
- CSS3
- Vanilla JavaScript

## Backend
- Node.js
- Express.js

## Database
- MongoDB Atlas
- Mongoose

## Authentication
- JWT (JSON Web Token)

## Deployment
- Render
- Netlify / Vercel

---

# 📂 Project Structure

```bash
SmartCart/
│
├── backend/
│   │
│   ├── config/
│   │   └── db.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   │
│   ├── assets/
│   │   └── logo.png
│   │
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── cart.html
│   ├── orders.html
│   ├── admin.html
│   │
│   ├── style.css
│   ├── script.js
│   ├── cart.js
│   ├── orders.js
│   └── auth.js
│
└── README.md