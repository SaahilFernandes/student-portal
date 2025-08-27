import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import students from '../data/data.jsx'
export const Login = ({setUser}) => {
    const [form, setForm] = useState({username: "", password: ""})
    const [error, setError] = useState("")
    const navigate = useNavigate();

    const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

    const handleSubmit = (e) => {
        e.preventDefault();
    setError("");  
    const student=students.find((s)=>s.username===form.username && s.password===form.password)
    if(student){
        setUser(student);
        navigate(`/dashboard`)


    }
    else{
        setError("Invalid Credentials")
    }
    };

  return (
    <>

        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder='Username' name='username' value={form.username} onChange={handleChange} />
            <br />
            <input type="password" placeholder='Password' name='password' value={form.password} onChange={handleChange} />
            <br />
            <button type='submit' >Login</button>
            {error && <p style={{color:"red"}}>{error}</p>} 
            <br />

       </form>
    </>
   
  )
}
