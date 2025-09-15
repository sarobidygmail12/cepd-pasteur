"use client";
import React, { useEffect, useState } from "react";
import { callApi } from "@/app/Utils/api";
import CircularProgress from "@/components/ui/circular-progress";
import { Button } from "@/components/ui/button";

const CountFollower = () => {
  const [count, setCount] = useState<any>(0);
  const [loading, setLoading] = useState(true);

  const getCount = async () => {
    setLoading(true);
    try {
      const { data } = await callApi("newLetter/count", "GET", {});
      setCount(data.count);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCount();
  }, []);

  return loading ? <CircularProgress size="sm" color="primary" /> :   <Button>{count}</Button>
};

export default CountFollower;
