import { Router } from "express";
import { ingestCandles } from "./candle.controller.js";

const router = Router();
router.post("/", ingestCandles);

export default router;
