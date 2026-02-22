// import express from 'express'
// import dotenv from 'dotenv'
// import mongoose from 'mongoose'

// dotenv.config()

// const app = express()
// const PORT = process.env.PORT || 5000
// const URI = process.env.MONGO_URI

// try{
//   mongoose.connect(URI);
//   console.log("Connected to MongoDB")
// }
//  catch (error) {
//   console.error("Error connecting to MongoDB:", error)
// }
// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`)
 
// })
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const errorHandler = require("./middleware/errorMiddleware");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/posts", require("./routes/postRoutes"));
app.use("/api/comments", require("./routes/commentRoutes"));

app.use(errorHandler);
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

app.listen(process.env.PORT, () =>
  console.log(`Server running on  the port ${process.env.PORT}`)
);
