import express from 'express'
const formRouter = express.Router();

import{getData,postData,putData,deleteData} from'../controller/userController.js';

formRouter.get("/get",getData);
formRouter.post("/insert",postData);
formRouter.put("/update/:id",putData);
formRouter.delete("/delete/:id",deleteData);

export default  formRouter