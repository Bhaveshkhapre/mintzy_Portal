import { Worker, Queue } from "bullmq";
import { redis } from "../../config/redis.js";
import { prisma } from "../../config/db.js";
import { calculateSignal } from "../../utils/technical.js";

export const signalQueue = new Queue("signalQueue", {
  connection: redis,
});

new Worker(
  "signalQueue",
  async job => {
    const { tenantId, symbol, timeframe } = job.data;
    const candles = await prisma.candle.findMany({
      where: { tenantId, symbol, timeframe },
      orderBy: { ts: "asc" },
    });

    const result = calculateSignal(candles);

    const saved = await prisma.signal.create({
      data: {
        tenantId,
        symbol,
        timeframe,
        type: result.type,
        confidence: result.confidence,
      },
    });

    await redis.set(
      `latest:${tenantId}:${symbol}:${timeframe}`,
      JSON.stringify(saved)
    );

    return saved;
  },
  { connection: redis }
);
