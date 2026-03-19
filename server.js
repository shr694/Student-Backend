const express = require("express")
const cors = require("cors")
require("dotenv").config()
const connectDB = require("./config/db")
const studentRoutes = require("./routes/studentRoutes")
const auth=require("./middleware/authMiddleware")
const authRoutes=require("./routes/authRoutes")

// Connect DB
connectDB()


const app = express()

// ⚠️ Important: parse JSON before routes
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors())

// upload image

app.use("/uploads",express.static("uploads"))

// Routes
app.use("/api/students", studentRoutes)

app.use("/api/auth",authRoutes)


app.get("/admin",auth,(req,res) => {
    res.json({message:"Welcome To Admin Dashboard"})
})

// Start server
const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Server running on port ${PORT} ✅`))