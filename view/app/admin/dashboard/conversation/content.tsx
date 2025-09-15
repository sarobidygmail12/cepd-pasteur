"use client"

import React, { useEffect } from "react"
import { PlusCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import useChat from "@/app/Store/Chat"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Skeleton } from "@/components/ui/skeleton"
import DialogChat from "./form"

const Conversation = () => {
  const { listChat, loading, getListChat, clicked, createNew } = useChat()

  useEffect(() => {
    getListChat()
  }, [])

  return (
    <div className="container mx-auto p-4">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            Les conversations
          </h2>
        </div>
        <Button onClick={createNew} variant="outline">
          <PlusCircle className="h-4 w-4 mr-2" />
          Cree une nouvelle groupe de discussion
        </Button>
      </div>

      <ScrollArea className="h-[calc(100vh-200px)]">
        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-4 mb-2">
                  <Skeleton className="h-4 w-1/4 mb-2" />
                  <Skeleton className="h-4 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
             <motion.div
                layout={true}
              >
                  <AnimatePresence>
                    {listChat.map((chat) => (
                      <motion.div
                        key={chat.id}
                        layout={true}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Card className="cursor-pointer hover:bg-accent mb-2" onClick={clicked(chat)}>
                          <CardContent className="p-4">
                            <h3 className="font-semibold mb-1">{chat.name}</h3>
                            <p className="text-sm text-muted-foreground">{chat.description}</p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
              </AnimatePresence>
          </motion.div>

          </div>
        )}
      </ScrollArea>

      <DialogChat />
    </div>
  )
}

export default Conversation

