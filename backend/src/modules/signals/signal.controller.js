import { prisma } from "../../config/db.js";
import { redis } from "../../config/redis.js";
import { signalQueue } from "./signal.worker.js";

export async function generateSignal(req, res) {
  const { symbol, timeframe } = req.query;
  const job = await signalQueue.add("generate", {
    tenantId: req.tenantId,
    symbol,
    timeframe,
  });
  res.json({ jobId: job.id });
}

export async function getLatest(req, res) {
  const { symbol, timeframe } = req.query;
  const key = `latest:${req.tenantId}:${symbol}:${timeframe}`;

  const cached = await redis.get(key);
  if (cached) return res.json(JSON.parse(cached));

  const latest = await prisma.signal.findFirst({
    where: { tenantId: req.tenantId, symbol, timeframe },
    orderBy: { createdAt: "desc" },
  });

  if (latest) await redis.set(key, JSON.stringify(latest));

  res.json(latest);
}
