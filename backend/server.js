import express from "express";
import cors from "cors";
import {connectDB} from "./config/db.js";
import foodRoutes from "./routers/foodroute.js";



const app = express();
const port = 4000;

// middleware
app.use(express.json())
app.use(cors())


// db connection
connectDB();

app.get("/",(req,res)=>{
    res.send("API Working")
})

// Routes
app.use("/api/foods", foodRoutes);

app.listen(port,()=>
{
    console.log(`server statrted on http://localhost:${port}`)
})

//mongodb+srv://greatstack:135792468@cluster0.rooqlmx.mongodb.net/?