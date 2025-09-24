import React from 'react';

import './Layout.css';
import Theme from '../Theme';
import { Route, Routes } from 'react-router-dom';
import User from '../UserComponents/User/User';
import Admin_Login from './../UserComponents/Admin/Admin_Login'
import Customer_Login from './../UserComponents/Customer/Customer_Login/Customer_Login'
import Customer_Signup from './../UserComponents/Customer/Customer_Signup/Customer_Signup';
import AdminDashboard from './../UserComponents/Admin/AdminDashboard';
import MyBookings from '../UserComponents/Customer/Customer_Login/MyBookings';
import FlightBookingForm from '../UserComponents/Customer/Customer_Login/FlightBookingForm';

const Layout = () => {
  return (
    <div className='theme container'> 
    
      <Routes>
      <Route path="/" element={<Theme/>}/>
        <Route path="/User" element={<User/>}/>
         <Route path='/admin-login' element={<Admin_Login/>}/>
               <Route path='/customer-login' element={<Customer_Login/>}/>
                 <Route path="/flight-booking" element={<FlightBookingForm/>} />
                 <Route path="/my-bookings" element={<MyBookings/>} />
                    
                <Route path="/customer-signup" element={<Customer_Signup/>} />
                 <Route path="/admin-dashboard" element={<AdminDashboard/>} />
    </Routes>
  
    </div>
  );
};

export default Layout;