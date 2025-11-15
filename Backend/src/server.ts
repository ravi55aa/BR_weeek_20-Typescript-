import app from "./app";
const port = 5000;
import connectDB from "../src/Config/db";

connectDB();

app.listen(port,()=>{
    console.log('http://localhost:5000');
});   