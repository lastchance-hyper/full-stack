import { useEffect, useState } from "react"
import { getUsers } from "../services/userServices"
import type UserType from "../types/user"
import UserCard from "../components/UserCard"
import UserForm from "../components/UserForm"

const Users = () => {

  const [users, setUsers] = useState<Array<UserType>>([])
  const [err, setErr] = useState<string>('')
  const [editUser, setEditUser] = useState<UserType | null>(null)

  useEffect(()=>{
    getUsers()
      .then(data => setUsers(data))
      .catch(error => setErr(error.message))

  }, [])

  const pushUser = (user: UserType)=>{
    setUsers([...users, user])
  }

  if(err) return <div className="p-3 border border-red-800 text-red-800 bg-red-200 text-2xl">{err}</div>

  return (
    <div className="flex flex-col gap-4 p-4 items-center w-full ">
        <UserForm pushUser={pushUser} editUser={editUser} setEditUser={setEditUser}/>
        {
            users.map((u, i)=> (
                <UserCard user={u} key={i} setEditUser={setEditUser}/>
            ))
        }
    </div>
  )
}

export default Users