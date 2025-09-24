import React, { useRef, useState } from 'react'
import './User.css'
import { Link, Route, Router, Routes } from 'react-router-dom'



function User() {

  return (
    <div className='user-container'>
      <h1 className='user-title'>User Options</h1>
      <div className='link-group'>
       <Link to="/admin-login" className='a-b user-link'>Admin Login</Link>
        <Link to="/customer-login" className='a-b user-link'>Customer Login</Link>
        <Link to="/customer-signup" className='a-b user-link'>Customer Signup</Link>

      </div>
      
    </div>
  )
}

export default User