# 📝 Blog API

A RESTful Blog API built using Node.js, Express.js, and MongoDB.
This API allows users to perform full CRUD operations on blog posts.

---

## 🚀 Features

- Create a new blog post
- Get all blog posts
- Get single blog post by ID
- Update blog post
- Delete blog post
- MongoDB database integration
- Environment variables using dotenv
- Proper MVC folder structure

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Dotenv
- Nodemon

---

## 📂 Project Structure

blog-api/
│
├── models/
│   └── blogModel.js
│
├── controllers/
│   └── blogController.js
│
├── routes/
│   └── blogRoutes.js
│
├── .env
├── server.js
├── package.json
└── README.md

---

## ⚙️ Installation

1. Clone the repository

2. Install dependencies
   npm install

3. Create a .env file and add:

   PORT=5000
   MONGO_URI=your_mongodb_connection_string

4. Run the server
   npm run dev

Server will run at:
http://localhost:5000

---

## 📌 API Endpoints

### Create Blog
POST /api/blogs

### Get All Blogs
GET /api/blogs

### Get Single Blog
GET /api/blogs/:id

### Update Blog
PUT /api/blogs/:id

### Delete Blog
DELETE /api/blogs/:id

---

## 🧠 Author
Raja Durai.A