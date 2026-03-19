const mongoose = require("mongoose")
require ("dotenv").config() 
//load MONGOURI from .env

//function to connect to MongoDB
const connectDB = async ()=>{

    try{
        await mongoose.connect(process.env.MONGOURI)
            // usenewUrlpaser: true,
            // useUnifiedTopology:true
    
        console.log("MongoDB connected successfully")
    }

   catch (err){
        console.error("MongoDB connection failed",err.message)
        process.exit(1) // stop server if  DB connection fails
    }
}

//export the server to use in server.js
module.exports = connectDB