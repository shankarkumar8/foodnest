import { Users } from 'lucide-react'
import React, { createContext, useState } from 'react'
import toast from 'react-hot-toast'

export const AuthContextData=createContext(null)
const AuthContext = ({children}) => {
    let [user,setUser]=useState(JSON.parse(localStorage.getItem("loggedInUSer")) || null )
    const signup =(username,email,password)=>{
        const users=[]
        const newUser={
            id:Data.now(),
            username,email,password
        }
        users.push(newUser)
        localStorage.getItem("users",JSON.stringify(users))
        return "success"
    }

     const login =(email,password)=>{
       const users=JSON.parse(localStorage.getItem("users"))
       const foundUser=users.find((u)=>{
        return u.email === email && u.password === password
       })

       if(foundUser){
        localStorage.setItem("loggedInUser",JSON.stringify(foundUser))
        setUser(foundUser)
        toast.success("User logged in successfull")
       }
       else{
        toast.error("invalid email or pssword")
       }
       return "success"
    }
    const logout =() =>{
        localStorage.removeItem("loggedInUser")
        setUser(null)
    }
  return (
    <AuthContextData.Provider value={{signup,login,user,logout}}>
        {children}
    </AuthContextData.Provider>
  )
}

export default AuthContext