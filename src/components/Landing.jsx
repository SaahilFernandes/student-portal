import React from 'react'
import { Login } from './Login'
import { useNavigate } from 'react-router-dom'

export const Landing = () => {
     const navigarte = useNavigate();
  return (
    <div>
        
        <h1>Welcome</h1>

        <button onClick={()=>{navigarte("/login")}}>Login</button>
    </div>
)
}
