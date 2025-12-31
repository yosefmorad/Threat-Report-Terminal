import express from 'express'
import 'dotenv/config'
import RoutReports from './routs/Routreports.js'



const app = express()
app.use(express.json())
app.use('/reports' ,RoutReports)










app.listen(3000 ,()=>{
    console.log(
        "server run on port 3000"
    );
    
})