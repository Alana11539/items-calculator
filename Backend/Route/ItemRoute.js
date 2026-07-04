import { calculateItems } from "../controller/ItemsController.js";
import express from "express";

const router = express.Router();

router.post("/calculateItems", calculateItems);
export default router;