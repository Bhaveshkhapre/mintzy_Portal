import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function History() {
  const [data, setData] = useState([]);

  const fetchHistory = async () => {
    const res = await api.get("/v1/signals/history?page=1&pageSize=20");
    setData(res.data);
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h2>Signal History</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
