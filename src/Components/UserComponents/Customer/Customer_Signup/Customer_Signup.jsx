import React, { useState } from 'react'
import './Customer_Signup.css'
function Customer_Signup() {
  const [formData,setFormData]= useState({
    name:'',
    gender:'',
    userId:'',
    password:'',
    phone:'',
    email:'',
  });

  const change=(e)=>{
    setFormData({...formData,[e.target.name]: e.target.value})
  }
  const signup=()=>{
    const users=JSON.parse(localStorage.getItem('customers'))||[];
    const userExists= users.find((user)=>user.userId===formData.userId);

    if(userExists){
      alert('User ID is already Exists Try another one.');
      return;
    }
    users.push(formData);

    localStorage.setItem('customers',JSON.stringify(users));
    console.log("Saved users:", JSON.parse(localStorage.getItem('customers')));
    alert('Signup successful! please Login.')
  }
   
  return (
    <div class="form-wrapper">
    <div className='signup-container'>
      <h2>Customer Signup</h2>
      <input className='CS' name='name' placeholder='Enter Name' onChange={change}/>
      <input className='CS'name='gender' placeholder='Gender' onChange={change}/>
      <input className='CS' name='userId' placeholder='UserID' onChange={change}/>
      <input className='CS'name='password'type='password' placeholder='Password' onChange={change}/>
            <input className='CS'name='phone' placeholder='Phone Number' onChange={change}/>
      <input className='CS'name='email' placeholder='Email ID' onChange={change}/>
      <button className='btn-CS'onClick={signup}>Sign Up</button>
    </div>
    </div>
  )
}

export default Customer_Signup
