import React from 'react'
import { FaFacebook, FaInstagram, FaWhatsapp,FaTwitter } from 'react-icons/fa'
import { Link } from 'react-router-dom'


const Footer = () => {
  return (

    <footer className=' bg-gray-800 text-white  py-8  px-4 md:px-16 lg:px24'>
      <div className='container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8  '>
        <div>
          <h3 className='text-xl font-semibold'>z-Shop</h3>
          <p className='mt-4'>Your one-stop shop for all your  needs.shop with us and expirence the best online
             shopping experience</p>
        </div>
        <div className='flex flex-col md:items-center'>
          <h3 className='text-xl font-semibold'>Quick Links</h3>
          <ul className='mt-2 space-y-2'>
            <li><Link to={'/'} className='hover:underline'>Home</Link></li>
            <li><Link to={'/shop'} className='hover:underline'>Shop</Link></li>
            <li><Link to={'/contact'} className='hover:underline'>Contact</Link></li>
            <li><Link to={'/about'} className='hover:underline'>About</Link></li>
          </ul>
        </div>
        <div >
          <h3 className='text-xl font-semibold'>Follow Us</h3>
          <div className='flex space-x-4 mt-4 text-xl'>
            <a href="" className='hover:text-gray-400'><FaFacebook/></a>
            <a href=""  className='hover:text-gray-400'><FaInstagram/></a>
            <a href="" className='hover:text-gray-400'><FaWhatsapp/></a>
            <a href="" className='hover:text-gray-400'><FaTwitter/></a>
          </div>
          <form className='flex items-center justify-center mt-8'><input type="email" placeholder='Enter Email' className='border border-gray-600 w-full rounded-l-lg p-2  '/>
          <button className='bg-red-600 text-white px-4 py-2 rounded-r-lg '>Subscribe</button></form>
        </div>
        </div>
        <div className='mt-8 border-t border-gray-700 pt-4'>
          <div className='container mx-auto flex flex-col md:flex-row justify-between items-center'>
            <p >&copy; 2025 z-shop All rights reserved</p>
            <div className='flex space-x-4 mt-4 md:mt-0'>
              <a href="" className='hover:underline'>Privact Policy</a>
              <a href=""  className='hover:underline'>Terms & Conditions</a>
            </div>
          </div>
        </div>
    </footer>


  )
}

export default Footer