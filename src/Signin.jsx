import React from 'react'
import './Login.css'
export default function Signin() {
  return (
    <div className='main'>
        <h1 className='p1'>SignUp</h1>
      <input  className="p2" type='text' placeholder='👤  Username'></input><br></br><br></br>
      <input  className="p7" type='text' placeholder='✉   Email'></input><br></br><br></br>
       <input  className="p3"   type='text' placeholder='🔐  Password                                                   👁'></input><br></br><br></br>
       <p className='p5'> ✅️ i read and agree to the terms and condition </p><br></br><br></br>
        <input  className="p4" type='text' placeholder='CREATE ACCOUNT'></input><br></br><br></br>
          <p className='p6'>Allready have an account? Sign in</p>
    </div>
  )
}