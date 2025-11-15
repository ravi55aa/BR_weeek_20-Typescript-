import { Router, Request, Response } from "express";
import { upload } from "../../../Config/multer";
import { changeProfile,getUserByEmail } from "../../../Controllers/User/home.controller";

const router = Router();

router.post("/changeImage", upload.single("profileImg"), changeProfile);

router.get("/getUserCredByEmail",getUserByEmail)

export default router;
