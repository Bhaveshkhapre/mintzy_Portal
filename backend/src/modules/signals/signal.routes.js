import { Router } from "express";
import { generateSignal, getLatest } from "./signal.controller.js";

const router = Router();
router.post("/generate", generateSignal);
router.get("/latest", getLatest);

export default router;
