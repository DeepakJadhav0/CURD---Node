import db from "../config/db.js";

export async function  getAllData(){
        const [response , metadata] = await db.execute("SELECT * FROM tasks")
        return response;
}

export async function getSingleData(id) {
        const [response , metadata] = await db.execute(`SELECT * FROM tasks WHERE id = ?`,[id])
        return response;
}

export async function addData( task , is_done){
        const response = await db.execute(`INSERT INTO tasks(task ,is_done) VALUES ( ? , ? )`,[task , is_done])
        return response
}

export async function updateData(id , task){
        const reponse = await db.execute(`UPDATE tasks SET task = ? WHERE id = ?`,[task , id])
        return reponse
}

export async function deletData(id){
        const repsonse = await db.execute(`DELETE FROM tasks WHERE id = ?`,[id])
        return repsonse
}
