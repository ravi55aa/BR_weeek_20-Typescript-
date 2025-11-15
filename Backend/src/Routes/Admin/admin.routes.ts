import { Router } from "express";
const router=Router();

import { AdminLogin,EditUser,PrintUsersController } from "../../Controllers/Admin/login.controller";
import { upload } from "../../Config/multer";

const adminController=new AdminLogin();
const editUserByAdmin=new EditUser();
const printingUsers=new PrintUsersController();

router.post("/login",adminController.adminLogin);

router.get("/listusers",printingUsers.listUserData);

router.post("/dashboard/createUser",upload.single("profileImg"),editUserByAdmin.createUser);

router.put("/dashboard/editUser/:id",upload.single("profileImg"),editUserByAdmin.editUser);

router.delete("/dashboard/removeUser/:id", editUserByAdmin.removeUser);



export default router;