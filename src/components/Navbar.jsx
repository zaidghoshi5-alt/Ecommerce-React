// import React from 'react'
// import { FaSearch, FaShoppingCart, FaUser } from 'react-icons/fa'
// import { useSelector } from 'react-redux'
// import { Link } from 'react-router-dom'




// const Navbar = () => {                    //store cart
//   const products = useSelector(state=> state.cart.products)
//   return (
//    <div> <nav className='bg-white shadow-md'>
//       <div className='container mx-auto px-4 md:px-16 lg:px24 py-4 flex justify-between items-center' >
//         <div className='text-lg font-bold'>
//           <Link to={'/'}>z-shop</Link>
//           </div>
//         <div className='relative flex-1 mx-4 '>
//           <form><input type="text" placeholder='Search' className='w-full border rounded py-2 px-4' />
//          <FaSearch className='absolute top-3  right-3 text-red-500' /></form>
//          </div>
//         <div className='flex items-center space-x-4'>
//           <Link to={'/cart'} className='relative'><FaShoppingCart className='text-lg '/>
//             {products.length > 0 && (
//               <span className='absolute bottom-2 text-xs w-3.5 left-3 bg-red-600 text-white rounded-full flex justify-center items-center'>{ products.length}</span>
//             )}
//         </Link>
//           <button className='hidden md:block'>Login|register</button>
//           <button className='block md:hidden'><FaUser/></button>
//         </div>
       
//       </div>
//       <div className='flex items-center justify-center space-x-10 text-sm font-bold  py-4'>
//       <Link to={'/'} className='hover:underline'>Home</Link>
//       <Link to={'/shop'} className='hover:underline'>Shop</Link>
//       <Link className='hover:underline'>Contact</Link>
//       <Link className='hover:underline'>About</Link>
//         </div>
//     </nav>

//     </div>
    
//   )
// }

// export default Navbar 



import React, { useState } from 'react'
import { FaSearch, FaShoppingCart, FaUser } from 'react-icons/fa'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../Assets/logo.png'
import Modals from './Modals'
import Login from '../pages/Login'
import Register from '../pages/Register'


const Navbar = () => {
  const[ismodelAddress,setmodelAddress] = useState(false)
  const[isLogin,setisLogin] = useState(true)
  const products = useSelector(state => state.cart.products)

  const OpenSingUp = ()=>{
    setisLogin(false)
    setmodelAddress(true)
  }

  const OpenLogin = ()=>{
    setisLogin(true)
    setmodelAddress(true)
  }
  

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      {/* TOP NAV */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-4 flex flex-col md:flex-row md:justify-between md:items-center gap-4 md:gap-0">
       {/* LOGO */}
<div className="text-2xl font-bold text-gray-800 text-center md:text-left">
  <Link to="/" className="inline-flex items-center gap-2">
    <img src={logo} alt="Z‑Shop home" className="h-8 w-auto" />
    <span>Z‑Shop</span>
  </Link>
</div>


        {/* SEARCH BAR → always visible */}
        <div className="relative flex-1 w-full md:mx-4">
          <input 
            type="text" 
            placeholder="Search products..."
            className="w-full border border-gray-300 rounded-md py-2 pl-4 pr-10 focus:ring-2 focus:ring-red-500 outline-none"
          />
          <FaSearch className="absolute top-3 right-3 text-gray-500" />
        </div>

        {/* RIGHT ICONS */}
        <div className="flex items-center justify-center md:justify-end space-x-6">
          {/* CART */}
          <Link to="/cart" className="relative">
            <FaShoppingCart className="text-xl text-gray-700 hover:text-red-600 transition" />
            {products.length > 0 && (
              <span className="absolute -top-2 -right-2 text-xs w-5 h-5 bg-red-600 text-white rounded-full flex justify-center items-center">
                {products.length}
              </span>
            )}
          </Link>
          {/* LOGIN & USER */}
          <button className="hidden md:block text-gray-700 hover:text-red-600 transition"  onClick={()=>setmodelAddress(true)} >
            Login | Register
          </button>
          <button className="md:hidden" onClick={()=>setmodelAddress(true)}>
            <FaUser className="text-xl text-gray-700 hover:text-red-600 transition" />
          </button>
        </div>
      </div>
      
      {/* BOTTOM NAV LINKS */}
      <div className="flex items-center justify-center space-x-8 text-sm font-semibold tracking-wide border-t border-gray-100 py-3">
        <Link to="/" className="hover:text-red-600 transition">Home</Link>
        <Link to="/shop" className="hover:text-red-600 transition">Shop</Link>
        <Link to="/contact" className="hover:text-red-600 transition">Contact</Link>
        <Link to="/about" className="hover:text-red-600 transition">About</Link>
      </div>
      <Modals ismodelAddress={ismodelAddress} setmodelAddress={setmodelAddress}>
        { isLogin ? <Login OpenSingUp={OpenSingUp}/> : <Register OpenLogin={OpenLogin}/>}
      </Modals>
    </nav>
  )
}

export default Navbar

