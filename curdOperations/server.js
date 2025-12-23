import express, { response } from "express"
import router from "./router/router.js";

const app = express();

app.use(express.json())

app.use("/post",router)

app.listen(3000 ,()=>{
    console.log("Server has Created 3000..")
})