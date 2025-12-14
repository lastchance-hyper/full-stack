import axios from 'axios'
import type User from '../types/user'

const apiUrl = import.meta.env.VITE_API_URL

export async function getUsers():Promise<User[]>{
    try{
        const res = await axios.get<User[]>(`${apiUrl}/users`)
        return res.data
    }catch(err){
        console.error(err)
        throw err
    }
}

export async function addUser(user : User):Promise<User>{
    try{
        const res = await axios.post<User>(`${apiUrl}/users`, user)
        return res.data
    }catch(err){
        console.error(err)
        throw err
    }
}

export async function updateUser(user : User, id: string):Promise<User>{
    try{
        const res = await axios.put<User>(`${apiUrl}/users/${id}`, user)
        return res.data
    }catch(err){
        console.error(err)
        throw err
    }
}

export async function deleteUser(id: string):Promise<string>{
    try{
        const res = await axios.delete<string>(`${apiUrl}/users/${id}`)
        return res.data
    }catch(err){
        console.error(err)
        throw err
    }
}