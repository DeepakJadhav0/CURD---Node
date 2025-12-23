import express, { response } from "express"
import mysql from "mysql2/promise"

const app = express();

app.use(express.json())
 
const db = await mysql.createConnection({
        host : "localhost",
        user : "root",
        password : "simp1e@123",
        database : "api_demo"
})

// await db.execute(`CREATE DATABASE api_demo`)

// const response = await db.execute(`
//     CREATE TABLE tasks(
//     id  INT AUTO_INCREMENT PRIMARY KEY,
//     task VARCHAR(50) NOT NULL,
//     is_done BOOLEAN DEFAULT FALSE
//     );
//     `)

// const response = await db.execute(`
//     INSERT INTO tasks(task , is_done)
//     VALUES ("Study Late Night Than Sleep",0),
//             ("Sleep Upto 8 hourse a Day",1),
//             ("Do Yoga in morning for health",0);
//     `);

async function  getAllData(){
        const [response , metadata] = await db.execute("SELECT * FROM tasks")
        return response;
}

async function getSingleData(id) {
        const [response , metadata] = await db.execute(`SELECT * FROM tasks WHERE id = ?`,[id])
        return response;
}

async function addData( task , is_done){
        const response = await db.execute(`INSERT INTO tasks(task ,is_done) VALUES ( ? , ? )`,[task , is_done])
        return response
}

async function updateData(id , task){
        const reponse = await db.execute(`UPDATE tasks SET task = ? WHERE id = ?`,[task , id])
        return reponse
}

async function deletData(id){
        const repsonse = await db.execute(`DELETE FROM tasks WHERE id = ?`,[id])
        return response
}

app.get("/", (req,res)=>{
    getAllData()
        .then((data)=>{
            res.json(data)
        })
        .catch((error)=>{
            res.status(500).json({message : "Erro has occured", err : error.message})
        })
})

app.get("/:id", async (req,res)=>{
    let id = req.params.id
    const data = await getSingleData(id)
    res.json(data)
})

app.post("/" , async (req,res)=>{
    let task = req.body.task
    let is_done = req.body.is_done
    const data = await addData(task , is_done)
    res.json(data)
} )

app.patch("/:id" , async (req,res)=>{
    let id = req.params.id
    let task = req.body.task
   const data = await updateData(id , task);
   if(data){
    res.json({message : "Data has Updated..."})
   }else{
    res.json("Error occured....")
   }
})

app.delete("/:id" , async (req,res)=>{
    let id = req.params.id
    const data = await deletData(id)
    if(data){
        res.json({message : "Data Deleted Succefully...."})
    }else{
        res.json({error : "Error has Occured...."})
    }
})


app.listen(3000 ,()=>{
    console.log("Server has Created 3000..")
})