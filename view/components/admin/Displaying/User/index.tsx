'use client'

import React, { useEffect } from 'react'
import useUser from '@/app/Store/User'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {  RefreshCw, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
function TotalUserList() {
  const {  getTotalUser, count, loading } = useUser()

  useEffect(() => {
    getTotalUser()
  }, [])

  return (
    <Card className="w-full max mt-5">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">Abonner aux newsletter</CardTitle>
      <Users className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      {loading ? (
        <Skeleton className="h-12 w-full" />
      )  : (
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold">{count.toLocaleString()}</div>
        </div>
      )}
    </CardContent>
  </Card>
  )
}

export default TotalUserList