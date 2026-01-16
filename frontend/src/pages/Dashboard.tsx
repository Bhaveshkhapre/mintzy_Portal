import React, { useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [candles, setCandles] = useState("");
  const [jobId, setJobId] = useState("");

  const uploadCandles = async () => {
    try {
      const parsed = JSON.parse(candles);
      await api.post("/v1/candles", { candles: parsed });
      alert("Candles uploaded!");
    } catch {
      alert("Invalid JSON input");
    }
  };

  const generateSignal = async () => {
    const res = await api.post("/v1/signals/generate?symbol=BTC&timeframe=1h");
    setJobId(res.data.jobId);
    window.location.href = `/job/${res.data.jobId}`;
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Dashboard</h2>
      <textarea
        rows={10}
        cols={60}
        placeholder="Paste candle JSON here"
        onChange={(e) => setCandles(e.target.value)}
      />

      <br />
      <button onClick={uploadCandles}>Upload Candles</button>
      <button onClick={generateSignal}>Generate Signal</button>
    </div>
  );
}
