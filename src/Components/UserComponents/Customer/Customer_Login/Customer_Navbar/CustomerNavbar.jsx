import React, { useEffect, useState } from 'react'
import './CustomerNavbar.css';
import nav_logo from '../../assets/nav-logo.png'
import { Link } from 'react-router-dom';
import{Menu,X} from 'lucide-react'
import search_icon from '../../assets/search.png'



const CustomerNavbar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false); 

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);


  return (
    <nav className="navbar">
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
          <Link>Schedule</Link>
        </li>
        <li className="li-hover">
          <Link>Status</Link>
        </li>
        <li className="li-hover">
          <Link >Signup</Link>
        </li>
        <li className="li-hover">
          <Link to='contact_page'>Help</Link>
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
              <Link to="about-container" onClick={toggleSidebar}>Schedule</Link>
            </li>
            <li>
              <Link to="plan-container" onClick={toggleSidebar}>Status</Link>
            </li>
            <li>
              <Link to="/user" onClick={toggleSidebar}>Signup</Link>
            </li>
            <li>
              <Link to='contact_page' onClick={toggleSidebar}>Help</Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default CustomerNavbar;
