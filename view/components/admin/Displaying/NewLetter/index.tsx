"use client";

import React, { useEffect, useState } from "react";
import { callApi } from "@/app/Utils/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, RefreshCw, Users } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const NewsletterSubscribers = () => {
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getCount = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await callApi("newLetter/count", "GET", {});
      setCount(data.count);
    } catch (err: any) {
      console.error(err);
      setError("Failed to fetch subscriber count. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCount();
  }, []);

  return (
    <Card className="w-full max">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Abonner aux newsletter</CardTitle>
        <Users className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {loading ? (
          <Skeleton className="h-12 w-full" />
        ) : error ? (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : (
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold">{count.toLocaleString()}</div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default NewsletterSubscribers;

