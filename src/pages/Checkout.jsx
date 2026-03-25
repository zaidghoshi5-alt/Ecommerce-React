import React from 'react'
import { useState } from 'react'
import { FaAngleDown, FaAngleUp } from 'react-icons/fa'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const Checkout = ({setorder}) => {
  
  const [billing,setBilling]=useState(true);
  const [shipping , setShipping]=useState(false)
  const [payment,setPayment]=useState(false)
  const [paymentMethod,setPaymentMethod]=useState('cod')
  const  [shippinInfo , setShippingInfo]=useState({
    address: '',
    city: '',
    zip:''

  })


  const cart = useSelector(state => state.cart);
  const navigate = useNavigate()
  const handleOrder = ()=>{
  
    
     const newOrder = {
    products: cart.products,
    orNumb:"1123", 
   shippingDetails: shippinInfo,
   totalPrice: cart.totalPrice
    }
    setorder(newOrder);
    navigate('/order-confirmation')
  }
  return (

    <div className='container mx-auto py-8 px-5 md:px-16 lg:px-24 mb-20 '>
      <h3 className='text-2xl font-semibold mb-4'>CHECKOUT</h3>
      <div className='flex flex-col md:flex-row justify-between space-x-10 mt-8'>
        <div className='md:w-2/3'>
        {/* {billing} */}
          <div className='border shadow-lg border-gray-300 py-2 px-2 mb-6' >
            <div className='flex justify-between items-center' onClick={()=>(setBilling(!billing))}>
              <h3 className='text-lg font-semibold mb-2'>
                Billing Information
              </h3>
             { billing ?<FaAngleDown /> : <FaAngleUp/>}
               </div>
               <div className={`space-y-4 ${billing ? "": "hidden"}`}>
              <div>
                <div>
                  <label className='block text-gray-700'>Name</label>
                  <input type="text" placeholder='Enter Name' className='border border-gray-300 w-full py-2 px-3' />
                </div>
              </div>
              <div>
                <div >
                  <label className='block text-gray-700'>Email</label>
                  <input type="email" placeholder='Enter Email'className='border border-gray-300 py-2 px-3 w-full' />
                </div>
              </div>
              <div >
                <div>
                  <label className='block text-gray-700'>Phone</label>
                  <input type="tel" placeholder='Enter Phone'className='border border-gray-300 py-2 px-3 w-full' />
                </div>
              </div>
            </div>
            

              
          </div>
      
        {/* {shipping method} */}
          <div className='border shadow-lg border-gray-300 py-2 px-2 mb-6' >
            <div className='flex justify-between items-center' onClick={()=>(setShipping(!shipping))}>
              <h3 className='text-lg font-semibold mb-2'>
                Shipping Information
              </h3>
             { shipping ?<FaAngleDown /> : <FaAngleUp/>}
               </div>
               <div className={`space-y-4 ${shipping ? "": "hidden"}`}>
               
              <div>
                <div>
                  <label className='block text-gray-700'>Address</label>
                  <input type="text" placeholder='Enter Address' className='border border-gray-300 w-full py-2 px-3' onChange={(e)=>(setShippingInfo({...shippinInfo, address: e.target.value}))}/>
                </div>
              </div>
              <div>
                <div>
                  <label className='block text-gray-700'>City</label>
                  <input type="text" placeholder='Enter City Name'className='border border-gray-300 py-2 px-3 w-full ' onChange={(e)=>(setShippingInfo({...shippinInfo, city: e.target.value}))} />
                </div>
              </div>
              <div >
                <div>
                  <label className='block text-gray-700'>Zip Code</label>
                  <input type="number" placeholder='Enter zip code 'className='border border-gray-300 py-2 px-3 w-full' onChange={(e)=>(setShippingInfo({...shippinInfo, zip: e.target.value}))} />
                </div>
              </div>
            </div>
            

              
          </div>
         {/* {paymeny method} */}
          
          <div className='border shadow-lg border-gray-300 py-2 px-2 mb-6' >
            <div className='flex justify-between items-center' onClick={()=>(setPayment(!payment))}>
              <h3 className='text-lg font-semibold mb-2'>
                Payment Information
              </h3>
             { shipping ?<FaAngleDown /> : <FaAngleUp/>}
               </div>
               <div className={`space-y-4 ${payment ? "": "hidden"}`}>
               
              <div>
                <div>
                  <label className=' text-gray-700'>
                  <input type="radio" checked={paymentMethod === 'cod'} onChange={()=>{setPaymentMethod("cod")}}/> Cash on dilevry</label>
                </div>
              </div>
              <div>
                <div className='mb-2' >
                  <label className=' text-gray-700'>
                  <input type="radio" checked={paymentMethod === 'dc'} onChange={()=>{setPaymentMethod("dc")}}/> Debit Card</label>
                </div>
                {paymentMethod === 'dc' && (
                  <div className='bg-gray-200 p-4 rounded-lg mb-4'>
                    <h3 className='text-lg font-semibold mb-4'>Debit Card Information</h3>
                    <div className='mb-4'>
                      <label className='block text-gray-700 mb-2 font-semibold'>Card Number</label>
                      <input type="phone"placeholder='Enter Card Number' className='border w-full p-2 rounded bg-white' />
                    </div>
                     <div className='mb-4'>
                      <label className='block  text-gray-700 font-semibold mb-2'>Card Holder Name</label>
                      <input type="text" placeholder='Enter Card Holder Name' className='border w-full p-2 rounded bg-white' />
                    </div>
                    <div className='flex justify-between mb-4'>
                      <div className='w-1/2 mr-2'>
                        <label className='block text-gray-700 font-semibold mb-2'>Expiry Date</label>
                        <input type="tele" required className='border p-2 w-full bg-white rounded' placeholder='MM\YY'/>
                      </div>
                      <div className='w-1/2 ml-2'>
                        <label className='block text-gray-700 font-semibold mb-2'>CVV</label>
                        <input type="phone" placeholder='CVV'required className='border w-full p-2 bg-white rounded'/>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
            </div>
            

              
          </div>






          
        </div>
        <div className='md:w-1/3 bg-white p-6 rounded-lg shadow-md border border-gray-200'>
          <h3 className='font-semibold mb-4'>Order Summary</h3>
          <div className=' space-x-4'>
            {cart.products.map((product)=>(
               <div key={product.id} className='flex  justify-between'>
                <div className='flex items-center'>
                  <img src={product.image} alt="" className='w-16 h-16 object-contain rounded ' />
                <div className='ml-4'>
                  <h5 className='font-semibold'>{product.name}</h5>
                  <p className='text-gray-600 mb-1'>${product.price} x {product.quantity}</p>
                </div>
                 </div >
                 <div className='text-gray-800 ml-2'>${product.price * product.quantity}</div>
                </div>
            ))}
          </div>
          <div className='mt-4 border-t pt-4'>
            <div className='flex justify-between'>
              <span>Total Price:</span>
            <span className='font-semibold'>${cart.totalPrice.toFixed(2)}</span>
            </div>
          </div>
          <button onClick={handleOrder} className='w-full bg-red-500 text-white py-2 mt-6 hover:bg-red-800'>Place Order</button>
        </div>
      </div>


    </div>





  )
}






export default Checkout