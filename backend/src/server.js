import app from "./app.js";
import prisma from "./config/db.js";
import redis from "./config/redis.js";

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

/* ---------------- Graceful shutdown ---------------- */
const shutdown = async () => {
  console.log("🛑 Shutting down server...");

  try {
    await prisma.$disconnect();
    console.log("✅ Prisma disconnected");
  } catch (e) {
    console.error("❌ Prisma disconnect error", e);
  }

  try {
    if (redis.isOpen) {
      await redis.quit();
      console.log("✅ Redis disconnected");
    }
  } catch (e) {
    console.error("❌ Redis disconnect error", e);
  }

  server.close(() => {
    process.exit(0);
  });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
