const express = require("express");
const http = require("http");
const app = express();
const server = http.createServer(app);
const dotenv = require("dotenv");
dotenv.config();
const initSocket = require("./Controllers/socketManager");
initSocket(server);
const cors = require("cors");


const { StatusCodes } = require("http-status-codes");

const mongoose = require("mongoose");
mongoose.connect(process.env.MONGODB_URL)
.then(()=>{
    console.log("MONGODB CONNECTED");
})
.catch((err)=>{
    console.log("MONGODB CONNECTION ERROR: ",err);
})
 
app.use(express.json({limit : "100kb"}));
app.use(express.urlencoded({extended:true,limit : "100kb"}));

//CORS 
app.use(cors({
    origin : process.env.FRONTEND_URL
}));

const PORT = process.env.PORT;
server.listen(PORT,"0.0.0.0",()=>{
    console.log(`APP IS LISTENING TO ${PORT}`); 
});

app.get("/",(req,res)=>{
    res.status(StatusCodes.OK).json({message : "Currently on Home Tab"
    });
});

const authRoutes = require("./routes/authRoutes");
app.use("/auth",authRoutes);

const meetRoutes = require("./routes/meetRoutes");
app.use("/api/meetings",meetRoutes);

const userRoutes = require("./routes/userRoutes");
app.use("/api/user",userRoutes);

// ERROR HANDLING LOGIC
app.use((err,req,res,next)=>{
    const {statusCode = 500 , message = "Internal Server Error"} = err;
    res.status(statusCode).json({
        message
    });
});