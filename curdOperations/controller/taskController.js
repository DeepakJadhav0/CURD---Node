import { getAllData, getSingleData , addData , updateData , deletData } from "../model/taskModel.js"

export function getAllDataController(req,res){
    getAllData()
        .then((data)=>{
            res.json(data)
        })
        .catch((error)=>{
            res.status(500).json({message : "Erro has occured", err : error.message})
        })
}

export async function getSingleTaskController(req,res){
    let id = req.params.id
    const data = await getSingleData(id)
    res.json(data)
}


export async function addDataController(req,res){
    let task = req.body.task
    let is_done = req.body.is_done
    const data = await addData(task , is_done)
    res.json(data)
} 


export async function updateDataController(req,res){
    let id = req.params.id
    let task = req.body.task
   const data = await updateData(id , task);
   if(data){
    res.json({message : "Data has Updated..."})
   }else{
    res.json("Error occured....")
   }
}

export async  function deletDataController(req,res){
    let id = req.params.id
    const data = await deletData(id)
    if(data){
        res.json({message : "Data Deleted Succefully...."})
    }else{
        res.json({error : "Error has Occured...."})
    }
} 