import mysql from "mysql2/promise"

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

export default db;