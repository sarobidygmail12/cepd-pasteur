'use client'
import React,{ useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { UserCard } from '@/components/admin/Card/List/user'
import  DialogForm  from './form'
import  useUser  from '@/app/Store/User'

interface UserData {
  id: string
  firstName: string
  lastName: string
  gender: string
  img: string
}

 function UserList() {
  const [page, setPage] = useState(1)
  const [filter, setFilter] = useState('')
  const { getList, loading, list, createNew, onSelect, getTotalUser, count } = useUser()

  useEffect(() => {
    getList(filter, page)
  }, [filter, page])

  useEffect(() => {
    getTotalUser()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setFilter(e.target.value)
  const next = () => setPage(page + 1)
  const back = () => setPage(page - 1)

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Utilisateur inscrit {count > 0 ? `(${count})` : ''}</span>
          <Button variant="outline" size="icon" onClick={createNew}>
            <Plus className="h-4 w-4" />
            <span className="sr-only">Add new user</span>
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-2 mb-4">
          <Input
            type="text"
            placeholder="Search users..."
            onChange={handleChange}
          />
        </div>
        {loading ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(12)].map((_, index) => (
            <div key={index} className="border rounded-lg p-4 shadow-sm">
              <div className="space-y-4">
                <Skeleton className="h-[100px] w-full rounded-xl" />
              </div>
            </div>
          ))}
        </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {list.map((user: UserData) => (
              <UserCard
                key={user.id}
                name={`${user.firstName} ${user.lastName}`}
                gender={user.gender}
                imageUrl={user.img}
                onClick={onSelect(user)}
              />
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button
          variant="outline"
          onClick={back}
          disabled={page <= 1}
          className="w-[100px]"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Précédent
        </Button>
        <Button
          variant="outline"
          onClick={next}
          className="w-[100px]"
        >
          Suivant <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
      <DialogForm />
    </Card>
  )
}

export default UserList