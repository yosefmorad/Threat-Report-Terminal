
import { MongoClient } from "mongodb"

let client;
let db;


export default  async function connection(uri ,dbname){
    if (db) return db;
    client = new MongoClient(uri)
    await client.connect()
    db = client.db(dbname)
    return db 

 
}

