import React from 'react'
import './About.css'
import Contact from '../Contact/Contact'
import Country_Slider from '../Country_Slider/Country_Slider'
const About = () => {
  return (
  <div className='contact-container'>
    <div className='about-container'>
        
      <div className='about-content'>
        <h1>About Us</h1>
        <p>
            Welcome to <span className='highlight'> Fly High </span>
             - your trusted partner in seamless flight booking experiences. Our platform is designed to make your travel planning easy, efficient, and enjoyable.
        </p>
        <p>
            Whether you're flying for buisness or leisure, we help you find the best flights at the best prices.
            With real-time updates, secure-booking, and 24/7 customer support, we committed to taking your journey beyond the skies.
        </p>
        <p>
            Join thousands of happy travelers who trust<span className='highlight'> Fly High</span> to take off with confidence.
        </p>
      </div>
 
    </div>
    </div>
  )
}

export default About
