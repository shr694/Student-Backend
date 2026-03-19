const express=require("express")
const router=express.Router()
const auth= require("../middleware/authMiddleware")
app.get("/",auth,(req,res) => {
    res.json({meaage:"Welcome To Admin Dashboard"})
})

module.exports=router;