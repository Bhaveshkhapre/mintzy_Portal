import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function JobStatus() {
  const { id } = useParams();
  const [status, setStatus] = useState<any>("PENDING");

  const checkStatus = async () => {
    const res = await api.get("/v1/jobs/" + id);
    setStatus(res.data);
  };

  useEffect(() => {
    const interval = setInterval(checkStatus, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h2>Job Status: {id}</h2>
      <pre>{JSON.stringify(status, null, 2)}</pre>
    </div>
  );
}
