import React, { useState } from 'react'
import './Admin_Login.css'
import { useNavigate } from 'react-router-dom';
function Admin_Login() {

  const[adminId,setAdminId]=useState('');
  const[adminPass,setAdminPass]=useState('');
  const navigate= useNavigate();

  const funcLogin=()=>{
    if(adminId ==="FlyHigh@2025" && adminPass === "292002"){
      alert('Admin Login Successful');
      navigate('/admin-page')
    }
    else{
      alert('Invalid Id or Password');
    }
  }
  return (
    <div className='login-container'>
      <h2>Admin Login</h2>
      <input className="AL"type='text' placeholder='Admin ID' value={adminId} onChange={(e)=>setAdminId(e.target.value)}/>
      <input className="AL"type='password' placeholder='Password' value={adminPass} onChange={(e)=>setAdminPass(e.target.value)}/>
      <button className='A_L'onClick={funcLogin}>Log in</button>
    </div>
  )
}

export default Admin_Login
