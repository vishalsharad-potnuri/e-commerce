import express from "express"
import cors from "cors"
import {connectdb} from "./config/db.js"
import foodRoute from "./routes/foodRoute.js"

const app = express()
const port = 4000

app.use(express.json())
app.use(cors())

connectdb();

app.use("/api/food",foodRoute)

app.get("/",(req,res)=>{
    res.send("API working");
})

app.listen(port, ()=>{
    console.log(`Server Started on http://localhost:${port}`)
})
