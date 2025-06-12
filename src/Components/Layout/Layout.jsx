import React from 'react';
import Navbar from '../Navbar/Navbar';
import './Layout.css';
import Theme from '../Theme';
import { Route, Routes } from 'react-router-dom';
import User from '../UserComponents/User/User';
import Admin_Login from './../UserComponents/Admin/Admin_Login'
import Customer_Login from './../UserComponents/Customer/Customer_Login/Customer_Login'
import Customer_Signup from './../UserComponents/Customer/Customer_Signup/Customer_Signup';

const Layout = () => {
  return (
    <div className='theme container'> 
    <Navbar/>
      <Routes>
      <Route path="/" element={<Theme/>}/>
        <Route path="/User" element={<User/>}/>
         <Route path='/Admin_Login' element={<Admin_Login/>}/>
               <Route path='/Customer_Login' element={<Customer_Login/>}/>
                <Route path="/Customer_signup" element={<Customer_Signup />} />
    </Routes>
  
    </div>
  );
};

export default Layout;