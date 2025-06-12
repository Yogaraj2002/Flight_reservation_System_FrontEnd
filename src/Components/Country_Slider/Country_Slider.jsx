import React, { useRef, useState } from 'react';
import './Country_Slider.css';
import indiaImg from '../../assets/country/india.jpg';
import canadaImg from '../../assets/country/canada.jpg';
import dubaiImg from '../../assets/country/dubai.jpg';
import franceImg from '../../assets/country/france.jpg';
import japanImg from '../../assets/country/japan.jpg';
import u_kImg from '../../assets/country/united-kingdom.jpg';
import u_sImg from '../../assets/country/united-states.jpg';
import chinaImg from '../../assets/country/china.jpg';
import australiaImg from '../../assets/country/australia.png'

const cards = [
  { id: 1, title: 'India', image: indiaImg, description:(
    <>
    <strong>Explore Diversity in Every Direction</strong><br/>
   <p>Discover India's rich heritage, vibrant cities and scenic landscapes with seamless domestic and international flight options.</p>
    </>
  ) },
  { id: 2, title: 'UK', image: u_kImg, description:(
    <>
    <strong>Fly to the Heart of Royal History</strong><br/>
   <p> From London to Edinburgh, connect with iconic landmarks and British charm through our top-rated UK flight routes.</p>
    </>
  )  },
  { id: 3, title: 'USA', image: u_sImg, description: (
    <>
    <strong>Discover the Land of Endless Possibilities</strong><br/>
   <p>From coast to coast, fly to the USA's busiest and most exciting destinations with flexibility and convenience.</p>
    </>
  ) },
  { id: 4, title: 'Canada', image: canadaImg, description: (
    <>
    <strong>Touch the Skies of the Great North</strong><br/>
   <p> Explore Canada's natural wonders and vibrant cities with flights to Toronto, Vancouver, Montreal, and beyond.

</p>
    </>
  ) },
  { id: 5, title: 'UAE', image: dubaiImg, description: (
    <>
    <strong>Fly into the Future of Luxury</strong><br/>
   <p>Reach dazzling Dubai and futuristic Abu Dhabi with direct flights and premium travel experiences.</p>
    </>
  ) },
  { id: 6, title: 'France', image: franceImg, description:(
    <>
    <strong>Jet Off to Romance and Culture</strong><br/>
   <p>Book flights to France and explore Paris, Provence, and the French Riviera, a timeless journey awaits.</p>
    </>
  ) },
  { id: 7, title: 'Japan', image: japanImg, description: (
    <>
    <strong>Fly into a World of Innovation and Tradition</strong><br/>
   <p>From Tokyo to Kyoto, experience Japan's unique culture, technology, and natural beauty with ease.</p>
    </>
  ) },
  { id: 8, title: 'China', image: chinaImg, description:(
    <>
    <strong>Connect with the Ancient and Modern</strong><br/>
   <p>Travel across historic cities and modern marvels with our reliable flight routes to China.</p>
    </>
  )},
  { id: 9, title: 'Australia', image: australiaImg, description:(
    <>
    <strong>Adventure Awaits Down Under</strong><br/>
   <p>Travel to the land of beaches, wildlife, and the Outback with smooth access to major Australian cities.</p>
    </>
  )},

];

function Country_Slider() {
  const sliderRef = useRef();
  const [expandedCard, setExpandedCard] = useState(null);

  const scroll = (dir) => {
    const cardWidth = sliderRef.current.children[0].offsetWidth
    sliderRef.current.scrollBy({ left: dir === 'left' ? -cardWidth : cardWidth, behavior: 'smooth' });
  };

  const handleCardClick = (id) => {
    setExpandedCard(prev => (prev === id ? null : id));
  };

  return (
    <div>
      <div className='plan-container'>
        <div className='plan-subcont'>
        <h1 className='plan-title'>World Wide Plans</h1>
        <h3 className='plan-subtitle'>Fly High Reservation - Connecting the world, One Flight at a Time</h3>
        <p className='plan-desc'> At <strong>Fly High Reservation</strong>, we believe the sky is not the limit - It's just the begining. Our mission is to provide seamless, secure, and smart flight booking services that span across the globe. Whether you're travelling for business, leisure or adventure, our platform offers world-class connectivity and real-time access to international and domestic flights.<br/>We aim to revloutionize the way people book flights by offering user-friendly features, global parternerships, and unmatched flexibility. With <strong>Fly High</strong>, your journey starts with confidence and convenience, no matter where you're headed.</p>
       </div>
      </div>
     
    <div className="slider-container">
      <button onClick={() => scroll('left')} className="nav-button glow-left">❮</button>
      <div className="carousel" ref={sliderRef}>
        {cards.map(card => (
          <div
            className={`carousel-card ${expandedCard === card.id ? 'expanded' : ''}`}
            key={card.id}
            onClick={() => handleCardClick(card.id)}>
            <img src={card.image} alt={card.title} />
            <div className="card-overlay">
              <h3>{card.title}</h3>
              <div className={`card-description ${expandedCard === card.id ? 'show' : ''}`}>
                <p>{card.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button onClick={() => scroll('right')} className="nav-button glow-right">❯</button>
  
    </div>
    <h3 className='plan-title1'>Book Anywhere.. Fly Everywhere.,</h3>
    </div>
  );
}

export default Country_Slider;
