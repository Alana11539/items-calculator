import express from "express";
import itemRoute from"./Route/ItemRoute.js";
import cors from "cors";
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/items", itemRoute);


app.listen(5000, ()=>{
    console.log("Server is running on port 5000");
})
