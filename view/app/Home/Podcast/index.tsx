"use client"
import React, { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Volume2, Play, Pause } from 'lucide-react'
import { Card, CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { toast } from "@/hooks/use-toast"
import { urlApi } from "@/app/Utils/api"

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState([0.75])
  const [progress, setProgress] = useState([0])
  const [isLoading, setIsLoading] = useState(true)
  const [podcastInfo, setPodcastInfo] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [currentTime, setCurrentTime] = useState("00:00")
  const [duration, setDuration] = useState("00:00")

  const audioRef = useRef<HTMLAudioElement>(null)

  const fetchPodcastInfo = async () => {
    setIsLoading(true)
    try {
      const fetching = await fetch(`${urlApi}/podcast/lastedPodcast`, {
        cache: "no-store",
      });
      const response: any = await fetching.json();
      setPodcastInfo(response);
    } catch (error) {
      console.log("error", error)
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la récupération des informations du podcast',
        variant: "destructive",
      })
      setError('Failed to load podcast information. Please try again later.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchPodcastInfo()
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume[0]
    }
  }, [volume])

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime
      const duration = audioRef.current.duration
      setProgress([current / duration * 100])
      setCurrentTime(formatTime(current))
    }
  }

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(formatTime(audioRef.current.duration))
    }
  }

  const handleProgressChange = (newValue: number[]) => {
    if (audioRef.current) {
      const newTime = newValue[0] / 100 * audioRef.current.duration
      audioRef.current.currentTime = newTime
      setProgress(newValue)
    }
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  if (isLoading) {
    return (
    <div className="min-h-[60vh] bg-[#f8a820] p-4 sm:p-6 flex items-center justify-center my-8 sm:my-12 md:my-16" >
        <Card className="w-full max-w-4xl bg-[#f8a820] border-none shadow-none">
          <CardContent className="p-4 sm:p-6 flex flex-col items-center md:items-start md:flex-row gap-6">
            <Skeleton className="w-full max-w-[320px] md:w-80 h-64 md:h-80 rounded-lg flex-shrink-0" />
            <div className="flex-1 space-y-4 md:space-y-6 w-full">
              <div className="space-y-2 md:space-y-4 flex flex-col items-center md:items-start">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-6 md:h-8 w-3/4" />
                <Skeleton className="h-4 w-full max-w-[320px] md:max-w-none" />
              </div>
              <div className="space-y-4 w-full flex flex-col items-center md:items-start">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 md:gap-4 w-full">
                  <Skeleton className="h-8 w-8 rounded-full" />
                  <Skeleton className="h-4 w-12" />
                  <Skeleton className="h-2 flex-1 min-w-[200px] max-w-[300px] md:max-w-none" />
                  <Skeleton className="h-4 w-12" />
                </div>
                <div className="flex items-center gap-2">
                  <Skeleton className="h-4 w-4" />
                  <Skeleton className="h-2 w-24 md:w-32" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (error) {
    return (
    <div className="min-h-[60vh] bg-[#f8a820] p-4 sm:p-6 flex items-center justify-center my-8 sm:my-12 md:my-16" >
        <Card className="w-full max-w-4xl bg-[#f8a820] border-none shadow-none">
          <CardContent className="p-6 text-center">
            <p className="text-red-600">{error}</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!podcastInfo) {
    return null
  }

  const formattedDate = new Date(podcastInfo.createdAt).toLocaleDateString('fr', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="min-h-[60vh] bg-[#f8a820] p-4 sm:p-6 flex items-center justify-center my-8 sm:my-12 md:my-16" >
      <Card className="w-full max-w-7xl bg-[#f8a820] border-none shadow-none">
        <CardContent className="p-4 sm:p-6 flex flex-col items-center md:items-start md:flex-row gap-6">
          {/* Image Section */}
          <div className="relative w-full max-w-[320px] md:w-80 h-64 md:h-80 flex-shrink-0 bg-white rounded-lg">
            <Image
              src={`${urlApi}/${podcastInfo.urlImg}`}
              alt={podcastInfo.title}
              fill
              className="object-cover rounded-lg"
              data-aos="zoom-in"
            />
          </div>

          {/* Content Section */}
          <div className="flex-1 space-y-4 md:space-y-6 w-full text-center md:text-left">
            <div className="space-y-2 md:space-y-4">
              <p className="text-black text-sm">{formattedDate}</p>
              <h2 
                className="text-2xl md:text-3xl text-black font-bold"
                data-aos="zoom-in"
              >
                {podcastInfo.title}
              </h2>
              <p 
                className="text-black text-sm md:text-base"
                data-aos="zoom-in"
              >{podcastInfo.seoDescription}</p>
            </div>

            {/* Audio Controls */}
            <div className="space-y-4 w-full flex flex-col items-center md:items-start">
              <audio
                ref={audioRef}
                src={`${urlApi}/${podcastInfo.urlUpload}`}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
              />
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 md:gap-5 w-full">
                <Button
                  className="h-8 w-8 color-white"
                  onClick={togglePlayPause}
                  data-aos="zoom-in"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4 color-white" />
                  ) : (
                    <Play className="h-4 w-4 color-white" />
                  )}
                </Button>

                  <span
                    data-aos="zoom-in"
                    className="text-xs md:text-sm text-black/60 w-12 text-center"
                  >
                    {currentTime}
                  </span>
                  <Slider
                    value={progress}
                    onValueChange={handleProgressChange}
                    max={100}
                    step={1}
                    className="flex-1 min-w-[200px] max-w-[300px] md:max-w-none"
                    data-aos="zoom-in"
                  />
                  <span 
                    className="text-xs md:text-sm text-black w-12 text-center"
                    data-aos="zoom-in"
                  >{duration}</span>

                <div 
                  className="flex items-center gap-2" 
                  data-aos="zoom-in"
                >
                  <Volume2 className="h-4 w-4 text-black" />
                  <Slider
                    value={volume}
                    onValueChange={setVolume}
                    max={1}
                    step={0.01}
                    className="w-24 md:w-32"
                  />
                </div>
              </div>
              </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

