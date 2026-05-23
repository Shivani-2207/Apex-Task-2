# 🚀 Interactive Login & Registration Authentication Website

A modern and fully responsive authentication website built using **HTML, CSS, JavaScript, Bootstrap 5, PHP, and MySQL**.
This project includes secure login and registration functionality with real-time validation, backend integration, and smooth user experience.

---

## ✨ Features

* 🔐 User Login & Registration System
* 📧 Live Username & Email Availability Checking
* 💪 Password Strength Indicator
* 👁️ Show / Hide Password Toggle
* ✅ Real-time Form Validation
* 🎨 Modern Responsive UI Design
* ⚡ Smooth Animations & Micro-interactions
* 🔔 Toast Notifications
* 🛢️ PHP & MySQL Backend Integration
* 📱 Mobile-Friendly Layout

---

## 🛠️ Tech Stack

* HTML5
* CSS3
* JavaScript
* Bootstrap 5
* PHP
* MySQL
* XAMPP

---

## 📂 Project Structure

```bash
auth-ui/
│
├── index.html
├── style.css
├── script.js
│
└── php/
    ├── db.php
    ├── check.php
    ├── login.php
    ├── register.php
    └── logout.php
```

---

## ⚙️ Setup Instructions

### 1️⃣ Install XAMPP

Download and install XAMPP:

* Apache
* MySQL

---

### 2️⃣ Move Project Folder

Place the project folder inside:

```bash
htdocs/
```

Example:

```bash
xampp/htdocs/auth-ui
```

---

### 3️⃣ Start Apache & MySQL

Open XAMPP Control Panel and start:

* Apache
* MySQL

---

### 4️⃣ Create Database

Open:

```bash
http://localhost/phpmyadmin
```

Create a database named:

```sql
auth_demo
```

---

### 5️⃣ Import SQL Schema

Run the following SQL:

```sql
CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login TIMESTAMP NULL
);
```

---

### 6️⃣ Configure Database Connection

Update `db.php`:

```php
$host = "127.0.0.1";
$db   = "auth_demo";
$user = "root";
$pass = "";
```

---

### 7️⃣ Run the Project

Open in browser:

```bash
http://localhost/auth-ui
```

---

## 📸 Preview

* Responsive Login Page
* Interactive Registration Form
* Live Validation & Authentication

---

## 🎯 Learning Outcomes

This project helped in understanding:

* Frontend & Backend Integration
* Authentication Systems
* PHP API Handling
* MySQL Database Operations
* AJAX & Fetch API
* Form Validation Techniques

---

## 🚀 Internship Task

Developed as **Task 2** during the **ApexPlanet Internship Program**.

---

## 👩‍💻 Author

Developed with passion for learning full-stack web development. ✨
