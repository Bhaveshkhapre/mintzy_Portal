export function calculateSignal(candles) {
  if (candles.length < 2)
    return { type: "HOLD", confidence: 10 };

  const last = candles[candles.length - 1];
  const prev = candles[candles.length - 2];

  if (last.close > prev.close)
    return { type: "BUY", confidence: 80 };
  if (last.close < prev.close)
    return { type: "SELL", confidence: 80 };

  return { type: "HOLD", confidence: 50 };
}
