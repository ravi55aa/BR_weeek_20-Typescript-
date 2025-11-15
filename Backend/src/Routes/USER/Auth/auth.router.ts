const {Router}=require("express");
const router=Router();
import {
    UserController
} from "../../../Controllers/User/auth.controller"
let authController=new UserController;


router.post("/register",authController.regUser);
router.post("/login",authController.loginUser);//
router.post("/refresh",authController.refreshToken);//

export default router as "authRouter";