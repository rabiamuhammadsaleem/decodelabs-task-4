# 📝 Project 4: Form Design & Validation

> A complete user authentication and blog management system with real-time form validation using JavaScript. Built for DecodeLabs Internship Task.

---

## 🎯 Project Overview

This project demonstrates **form handling, input validation, and dynamic error/success messages** using JavaScript. It includes a complete user authentication system (Signup/Login) and blog management features with Supabase backend.

---

## ✅ Project 4 Requirements Checklist

| Requirement | Status | Description |
|-------------|--------|-------------|
| Input Fields | ✅ Done | Username, Email, Password fields |
| Error Messages | ✅ Done | Inline red text below each field |
| Success Messages | ✅ Done | Green confirmation when all valid |
| Basic Validation | ✅ Done | Username (3 chars), Email (format), Password (6 chars + number) |
| Form Handling | ✅ Done | Submit prevents on validation error |
| JavaScript Logic | ✅ Done | Real-time + submit validation |

---

## ✨ Features

### 🔐 Authentication (Signup & Login)
- **Signup Form** - Create new account with real-time validation
- **Login Form** - Secure login with credential validation
- **Logout** - Session management with SweetAlert confirmation

### 📝 Blog Management
- **Create Posts** - Write and publish blog posts
- **Read All Posts** - View blogs from all users
- **My Blogs** - View, edit, and delete your own posts
- **Smart Read More** - Shows only for posts with 30+ words

### ✅ Form Validation Features
- **Real-time Validation** - Check fields as you type
- **Username Validation** - Min 3 chars, max 20 chars, alphanumeric + underscore
- **Email Validation** - Proper format with @ and domain
- **Password Validation** - Min 6 chars, at least 1 number
- **Login Validation** - Email format + password length check
- **Inline Error Messages** - Red text appears below invalid fields
- **Success Messages** - Green text when all fields are valid

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure |
| CSS3 | Custom styling (Glassmorphism) |
| JavaScript | Form validation & business logic |
| Tailwind CSS | Utility-first styling |
| Bootstrap 5 | Navbar & responsive layout |
| Supabase | Authentication & Database |
| SweetAlert2 | Beautiful popup alerts |
| Font Awesome | Icons |

---

## 📁 File Structure
decodelabs-task-4/
│
├── index.html # Signup Page (Form Validation)
├── login.html # Login Page (Form Validation)
├── post.html # Create Blog Post
├── all-blogs.html # View All Public Blogs
├── my-blogs.html # View My Blogs (Edit/Delete)
├── style.css # Custom CSS (Glassmorphism)
├── app.js # Main JavaScript (Validation + Supabase)
└── README.md # Project Documentation

text

---

## 📋 Validation Rules

| Field | Rule | Error Message |
|-------|------|---------------|
| **Username** | Required, 3-20 chars, a-z, A-Z, 0-9, _ | "Username must be at least 3 characters" |
| **Email** | Required, valid format (name@domain.com) | "Enter a valid email address" |
| **Password** | Required, min 6 chars, at least 1 number | "Password must contain at least one number" |
| **Login Email** | Required, valid format | "Enter a valid email address" |
| **Login Password** | Required, min 6 chars | "Password must be at least 6 characters" |

---


## 🗄️ Supabase Database Setup

**Table Name:** `posts`

| Column | Type | Description |
|--------|------|-------------|
| id | uuid (PK) | Auto-generated |
| user_id | uuid | User who created post |
| title | text | Post title |
| description | text | Post content |
| created_at | timestamp | Auto-generated |

---

## 🚀 How to Run Locally

### Prerequisites
- Any modern web browser (Chrome, Firefox, Edge)
- Internet connection (for CDN and Supabase)

### Steps

1. **Clone the repository**
```bash

git clone https://github.com/rabiamuhammadsaleem/decodelabs-task-4.git
cd decodelabs-task-4
Open in browser

# Simply open index.html in your browser
# Or use Live Server extension in VS Code

Sign Up / Login

Create a new account using Signup page

Login with your credentials

Start creating blog posts

🗄️ Supabase Setup (For Database)

If you want to run with your own Supabase backend:

Create a Supabase project at supabase.com

Create a posts table with following structure:

sql
CREATE TABLE posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

Update app.js with your credentials:

javascript
const supabaseUrl = "your-supabase-url";
const supabaseKey = "your-supabase-anon-key";


🔄 Live Demo
🌐 Live Demo URL: 
https://rabiamuhammadsaleem.github.io/decodelabs-task-4/
To enable GitHub Pages:

Go to repository Settings

Navigate to Pages section

Select branch: main and folder: / (root)

Click Save

Wait 2-5 minutes for deployment,