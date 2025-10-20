import express from 'express'
import cors from 'cors'
const app=express()
const port=3000;
import mongoose from "mongoose"
import { data } from './model/data.js';
app.use(cors())
app.use(express.json())
try{
    const conn=await mongoose.connect("mongodb://localhost:27017/mydatas")
}catch{
    console.log("Error connecting with data base")
}
app.post("/",(req,res)=>{
    const incdata=req.body;
    console.log(incdata)
    const Data=new data({data:incdata.data})
    Data.save()
    res.send("Data stored")
})
app.listen(port,()=>{
    console.log(`Server is runnig on http://localhost:${port}`)
})