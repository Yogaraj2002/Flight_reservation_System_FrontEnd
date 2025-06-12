import React, { useRef, useState } from 'react'
import './Theme.css'
import dark_arrow from '../assets/dark-arrow.png'
import {useNavigate} from 'react-router-dom'

const Theme = () => {

  const navigate =useNavigate();
  const arrowRef=useRef(null);
  const [disabled,setDisabled]=useState(false);

  const handleClick=()=>{
    if(arrowRef.current){
      arrowRef.current.classList.add('fly');
    }
    setTimeout(()=>{
      navigate('/User');
    },1200);
  };
  return (
    <div>
        <div className='theme-text'>
        <h1>Welcome to Fly High <br/> Your Flight Reservation System</h1>
         <p>Book your flights quickly and easily. Manage your reservations, check flight availability, and experience hassle-free travel planning all in one place.</p>
        <button className='btn theme_btn fadeLeftIn' onClick={handleClick} disabled={disabled}>Start Journey <img src={dark_arrow} alt="Arrow" className='arrow' ref={arrowRef} /></button>
        </div>
    </div>
  )
}

export default Theme
