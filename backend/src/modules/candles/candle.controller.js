import { prisma } from "../../config/db.js";

export async function ingestCandles(req, res) {
  const tenantId = req.tenantId;
  const candles = req.body.candles;

  try {
    await prisma.candle.createMany({
      data: candles.map(c => ({ ...c, tenantId })),
      skipDuplicates: true,
    });
    res.json({ message: "Candles ingested successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
