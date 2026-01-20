import express from 'express'
import cors from 'cors'
import 'dotenv/config.js'
import {connectDB} from './config/db.js'
import formRouter from'./routes/formRouter.js'












// app config:
const app = express();
const port = 3000


// middlewaree:
app.use(express.json())
app.use(cors())
app.use('/',formRouter)

// db connection;
connectDB()













app.get("/",(req,res)=>{
    res.send("Api Working")
})






// run the express server
app.listen(port,()=>{
    console.log(`Server Started on http://localhost:${port}`);
    
})
