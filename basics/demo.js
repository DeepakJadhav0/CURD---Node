import mysql from "mysql2/promise"

//! step1 - Connecting Database -

const db = await mysql.createConnection({
    host : "localhost",
    user : "root",
    password : "simp1e@123",
    database : "demo"
    // database : ""    --- if database exists
})

console.log("Connected...")

//! step2 - Creating Databse

// db.execute(`
//     create database demo
//     `);

console.log(await db.execute("select * from users"));

//! Step3 - Create Table 

// await db.execute(`
//    CREATE TABLE users(
//    id INT AUTO_INCREMENT PRIMARY KEY,
//    username VARCHAR(50) NOT NULL,
//    email VARCHAR(50) NOT NUll UNIQUE
//    ); 
//     `);

// console.log("Table has Created.....")

//! CRUD Operations

// -- NOT RECOMMENDED METHOD --


//? INSERT DATA ---

// await db.execute(`
//    INSERT INTO users(username , email)
//    VALUES ("Deepak","DeepakJadhav@gmail.com"); 
//     `);


// await db.execute(`
//     INSERT INTO users(username , email)
//     VALUES (? , ? ); 
//     `,["John" , "johncena@gmail.com"]);


//todo -- MOST RECOMMENDED
// await db.query(`
//     INSERT INTO users(username , email)
//     VALUES (? , ?); 
//     `,["Roman","Reines"]);

let data = [
    ["Rohan" , "Rohanpatil@gmail.com"],
    ["Chetan", "chetan@gmail.com"],
    ["Iron Man","Ironman@gmail.com"]
]

// db.query(`
//     INSERT INTO users(username , email)
//     VALUE ?
//     `,[data])

//? UPDATE DATA ---

// await db.query(`
//     UPDATE users
//     SET email = "Romanreighns@gmail.com"
//     WHERE id = "3"
//     `)


//todo -- MOST RECOMMENDED
// await db.query(`
//     UPDATE users
//     SET email = ?
//     WHERE id = ?  
//     `,["romanheigns@yahoo.com","3"]);

// 

//? DELET DATA --

//  await db.execute(" DELETE FROM users WHERE id = 2");