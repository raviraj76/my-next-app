"use client";
import { useEffect, useState } from "react";
import api from "@/lib/axios";

export default function AxiosTest() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    async function test() {
      const res = await api.get("/test");
      setMsg(res.data.message);
    }
    test();
  }, []);

  return (
    <div className="p-10 text-3xl font-bold text-green-400">
      {msg || "Loading..."}
    </div>
  );
}
