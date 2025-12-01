import React from 'react'
import './Signin.css'
export default function Login() {
  return (
    <div className='main'>
        <img className='p1' src='https://tse3.mm.bing.net/th/id/OIP._d5DRK1bFAI5BQgqKkhLKAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3'></img><br></br><br></br>
      <input  className="p2" type='text' placeholder='👤  Username'></input><br></br><br></br>
       <input  className="p3"   type='text' placeholder='🔐  Password                                   👁'></input>
       <p className='p5'> ✅️ Remember me </p>
        <p className='p6'>Forgot password?</p>
        <input  className="p4" type='text' placeholder='LOGIN'></input>

    </div>
  )
}