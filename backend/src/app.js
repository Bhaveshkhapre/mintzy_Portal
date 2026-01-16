import express from "express";
import authRoutes from "./modules/auth/auth.routes.js";
import candleRoutes from "./modules/candles/candle.routes.js";
import signalRoutes from "./modules/signals/signal.routes.js";
import auth from "./middleware/auth.js";
import tenant from "./middleware/tenant.js";

const app = express();

/* ---------------- Middlewares ---------------- */
app.use(express.json({ limit: "1mb" }));

/* ---------------- Routes ---------------- */
app.use("/v1/auth", authRoutes);
app.use("/v1/candles", auth, tenant, candleRoutes);
app.use("/v1/signals", auth, tenant, signalRoutes);

/* ---------------- Health ---------------- */
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

/* ---------------- 404 ---------------- */
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

/* ---------------- Error handler ---------------- */
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ message: "Internal server error" });
});

export default app;
