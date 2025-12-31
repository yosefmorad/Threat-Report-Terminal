import expresss from "express"
import {checkS} from '../middelwere/check.js'
import connection from '../db/connection.js'
import { ObjectId } from "mongodb"

const RoutReports = expresss()
const collectionName = "intel_reports"
const URI = process.env.URI
const DBNAME = process.env.DBNAME



const db = await connection(URI ,DBNAME)

RoutReports.post('/' ,checkS ,async (req ,res)=>{
    try{const data = req.body
      
        
        data.timestamp = new Date;
    const report =await  db.collection(collectionName).insertOne(data)
    
    
    res.json({id :report.insertedId})}
    catch(err){
        res.send(err.message);
        
    }


})


RoutReports.get('/high' ,async(req ,res)=>{
    try{

    

    const hith =await  db.collection(collectionName).find({threatLevel:{$gte:4 }}).toArray();
    res.json({data:hith})}
    catch(err){
        res.send(err.message)}
    

})



RoutReports.get('/get/:id' ,async (req ,res)=>{
    try{
    const id = req.params.id
    const report = await db.collection(collectionName).find({_id:new ObjectId(id)}).toArray()
    res.send(report)}
    catch(err)
{
    res.send(err.message)
}

})


RoutReports.put("/:id/confirm" ,(req ,res)=>{
    try{const id = req.params.id
    db.collection(collectionName).updateMany({id:id} ,{$set :{timestamp:true}})
    res.send("Updated report")
    }
    catch(err){
        res.send(err.message)
    }


})




RoutReports.delete('/delete/:id' ,async(req  ,res)=>{
    try{
    const id = req.params.id
    const de = await db.collection(collectionName).deleteOne({_id :new ObjectId(id)})
res.status(200).send(de)}

    catch(err){
        res.send(err.message)
    }

})











export  default RoutReports