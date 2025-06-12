import React, { useState } from 'react'
import './Customer_Login.css'
import { useNavigate } from 'react-router-dom';
function Customer_Login() {

 const [userId,setUserId]=useState('');
 const [password,setPassword]=useState('');
 const navigate=useNavigate();

 const login=()=>{
  const users=JSON.parse(localStorage.getItem('customers'))||[];
  const ValidUser = users.find(user => user.userId === userId && user.password === password);

  if(ValidUser){
    alert('Login Successful.');
    navigate('/User');
  }
  else{
    alert('Invalid User ID or Password.')
  }
 }

  return (
    <div className='login-containerCL'>
      <h2>Customer Login</h2>
      <input className='CL' type='text' placeholder='User ID' value={userId} onChange={(e)=>setUserId(e.target.value)}/>
      <input className='CL'type='password' placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
      <button className="C_L"onClick={login}>Login</button>      
    </div>
  )
}

export default Customer_Login
