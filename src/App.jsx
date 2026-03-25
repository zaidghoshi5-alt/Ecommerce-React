import React, { useState } from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Shop from './pages/Shop'

import Footer from './components/Footer'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Order from './pages/Order'
// src/App.jsx
import {  Navigate, Outlet } from 'react-router-dom';
import Login from './pages/Login';
import Error from './pages/Error'
import Contact from './pages/Contact'
import About from './pages/About'
// import HomesBeauty from './pages/HomesBeauty'









  function App(){
    const[order,setorder]=useState(null)
  return (
    <>
    <Navbar/>
    <Routes>
      
  
        <Route path="/" element={<Home />} />
        
     
      <Route path='/shop' element={<Shop/>}/>
       <Route path='/cart' element={<Cart/>}/>
       <Route path='/checkout' element={<Checkout setorder={setorder}/>}/>
       
       <Route path='/order-confirmation' element={<Order order={order}/>}/>

        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About/>} />
        {/* <Route path="/homes-beauty" element={<HomesBeauty/>} /> */}
        <Route path='/*' element={<Error/>}/>
    </Routes>
   
     <Footer/>
    </>
   
  )
}

export default App
