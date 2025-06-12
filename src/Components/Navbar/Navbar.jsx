import React, { useEffect, useState } from 'react'
import './Navbar.css';
import nav_logo from '../../assets/nav-logo.png'
import { Link } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';
import{Menu,X} from 'lucide-react'
import search_icon from '../../assets/search.png'

const Navbar = () => {
    const [sticky,setSticky]=useState(false);
  useEffect(()=>{
    window.addEventListener('scroll',()=>{
      window.scrollY >1000 ? setSticky(true):setSticky(false)
    })
  },[]);

  const [searchTerm, setSearchTerm] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false); 

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <nav className={`navbar ${sticky?'dark-nav':''}`}>
      <div className="logo-section">
        <img src={nav_logo} alt="Logo" className="logo-image" />
      </div>
          <div className="search-input-wrapper search-bar">
            <img src={search_icon} alt="Search" className="search-icon" />
            <input
              type="text"
              placeholder="Search flights..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
       <ul className="navbar-links">
        <li className="search-bar">
        </li>
        <li className="li-hover">
       <Link to="/">Home</Link>
        </li>
        <li className="li-hover">
          <ScrollLink to="about-container" smooth={true} offset={-50} duration={900}>About Us</ScrollLink>
        </li>
        <li className="li-hover">
          <ScrollLink to="plan-container" smooth={true} offset={300} duration={900} >Countries</ScrollLink>
        </li>
        <li className="li-hover">
          <Link to="/user">User</Link>
        </li>
        <li className="li-hover">
          <ScrollLink to='contact_page' smooth={true} offset={-90} duration={900}>Help</ScrollLink>
        </li>
      </ul>

      <div className="hamburger" onClick={toggleSidebar}>
        {sidebarOpen ? <X size={28} /> : <Menu size={28} />}
      </div>

      {sidebarOpen && (
        <div className="sidebar">
          <div className='sidebar-close' onClick={toggleSidebar}><X sixe={28}/></div>
          <ul>
            <li>
              <Link to="/" onClick={toggleSidebar}>Home</Link>
            </li>
            <li>
              <ScrollLink to="about-container" smooth={true} offset={-30} duration={900} onClick={toggleSidebar}>About Us</ScrollLink>
            </li>
            <li>
              <ScrollLink to="plan-container" smooth={true} offset={630} duration={900} onClick={toggleSidebar}>Countries</ScrollLink>
            </li>
            <li>
              <Link to="/user" onClick={toggleSidebar}>User</Link>
            </li>
            <li>
              <ScrollLink to='contact_page' smooth={true} offset={235} duration={900} onClick={toggleSidebar}>Help</ScrollLink>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
