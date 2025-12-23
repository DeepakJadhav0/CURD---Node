import { Router } from "express"
import { getAllDataController, getSingleTaskController, addDataController , updateDataController , deletDataController  } from "../controller/taskController.js";

const router = Router(); 

router.get("/", getAllDataController)

router.get("/:id", getSingleTaskController)

router.post("/" , addDataController)

router.patch("/:id" , updateDataController)

router.delete("/:id" , deletDataController)

export default router;

