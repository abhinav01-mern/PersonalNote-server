const express = require("express");
const noteRoutes = require("./routes/noteRoutes");
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");






require('dotenv').config()

const connectDb = require("./config/db") 



connectDb()

const cors = require("cors");

const app= express() 
const PORT = 5000;
app.use(cors());
app.use(express.json());


app.use("/uploads",express.static("uploads"));
app.use("/api/note",noteRoutes)
app.use("/api/user",userRoutes)
app.use("/api/auth",authRoutes)









console.log(process.env.MONGO_URL,"1");



app.listen(PORT,()=>{
    console.log(`server running at http://local:${PORT}`);
    
});