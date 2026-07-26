#  Inventory Management System

A modern **Inventory & Sales Management System** built using **Angular 17**, **Node.js**, **Express.js**, and **Couchbase**. This application helps businesses efficiently manage products, inventory, users, and stock operations through a responsive web interface.

---

## Project Overview

The Inventory Management System is designed to simplify inventory management by providing an easy-to-use platform for maintaining products, monitoring stock levels, issuing products, and controlling user access through Role-Based Access Control (RBAC).

This project follows a client-server architecture with Angular as the frontend and Node.js with Couchbase as the backend.

---

##  Features

### Authentication
- Secure Login
- Route Guards
- Session Management

### Dashboard
- Total Products
- Total Orders
- Revenue Overview
- Low Stock Alerts
- Dashboard Summary Cards

### Product Management
- Add Product
- Edit Product
- Delete Product
- Product Listing
- Search & Filter Products
- Category Management

### Inventory Management
- Stock Quantity Tracking
- Minimum Stock Level
- Product Issue Module
- Available Stock Validation
- Inventory Status Monitoring

### User Management
- User Creation
- Role Assignment
- Password Management

### Role-Based Access Control (RBAC)
- Admin
- Manager
- Operator
- Viewer

Menu access is dynamically controlled based on the assigned user role.

### Notifications
- Success Messages
- Error Messages
- Warning Alerts
- Toast Notifications

### Responsive Design
- Desktop Support
- Tablet Support
- Mobile Friendly

---

#  Technology Stack

## Frontend
- Angular 17
- TypeScript
- Bootstrap
- RxJS
- Angular Router
- ngx-toastr

## Backend
- Node.js
- Express.js

## Database
- Couchbase

## Version Control
- Git
- GitHub

---

# Project Structure

```
Inventory_System
│
├── frontend
│   ├── src
│   ├── app
│   ├── assets
│   └── environments
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── config
│   └── app.js
│
└── README.md
```

---

# Screenshots

> Add screenshots inside the repository under:

```
assets/screenshots/
```

Example:

```
assets/screenshots/login.png
assets/screenshots/dashboard.png
assets/screenshots/product-list.png
assets/screenshots/add-product.png
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/Azeemaze/Inventory_System.git
```

## Frontend Setup

```bash
cd frontend
npm install
ng serve
```

Application will run at:

```
http://localhost:4200
```

---

## Backend Setup

```bash
cd backend
npm install
node app.js
```

Server will run at:

```
http://localhost:3000
```

---

## Database Setup

1. Install Couchbase Server.
2. Create the required bucket.
3. Update database credentials inside the backend configuration file.

---

# Application Architecture

```
+----------------------+
|   Angular Frontend   |
+----------+-----------+
           |
       HTTP Requests
           |
+----------v-----------+
|   Express REST API   |
+----------+-----------+
           |
     Business Logic
           |
+----------v-----------+
|      Couchbase       |
|      Database        |
+----------------------+
```

---

# Key Features Implemented

- Authentication System
- Dashboard Analytics
- Product CRUD Operations
- Inventory Tracking
- Stock Validation
- Role-Based Access Control (RBAC)
- User Management
- Responsive UI
- REST API Integration
- Toast Notifications
- Form Validation
- Search & Filtering

---

# Future Enhancements

- Barcode Scanner
- QR Code Support
- Purchase Management
- Supplier Management
- Customer Management
- Sales Module
- Invoice Generation
- Reports Dashboard
- Export to Excel
- Export to PDF
- Email Notifications
- Audit Logs
- Dark Mode

---

# Skills Demonstrated

- Angular 17 Standalone Components
- TypeScript
- REST API Development
- CRUD Operations
- Authentication & Authorization
- Role-Based Access Control (RBAC)
- Couchbase Database Integration
- N1QL Queries
- Responsive UI Design
- RxJS
- HTTP Client
- Form Validation
- Error Handling
- Git & GitHub

---

# Learning Outcomes

This project helped strengthen practical experience in:

- Full Stack Development
- Angular Application Architecture
- REST API Development
- Database Design
- Authentication & Authorization
- Inventory Management Concepts
- Version Control using Git

---

#‍ Author

**Azeem A**

Full Stack Developer

**GitHub:**  
https://github.com/Azeemaze

---

# Support

If you found this project useful, consider giving it a **⭐ Star** on GitHub.

---
