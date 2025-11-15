const express = require('express');
const app = express();
const cors=require('cors');
const cookie_parser=require("cookie-parser");

import authRouter from "./Routes/USER/Auth/auth.router";
import homeRouter from "./Routes/USER/Profile/user.authenticated.route"
import adminRouter from "./Routes/Admin/admin.routes";

import { errorHandler } from "./Middlewares/error.middleware";


app.use(cors());
app.use(cookie_parser());
app.use("/uploads", express.static("uploads"));
app.use(express.json());

app.use("/auth",authRouter);
app.use("/home",homeRouter);

app.use("/admin",adminRouter);

app.use(errorHandler);

export default app;

