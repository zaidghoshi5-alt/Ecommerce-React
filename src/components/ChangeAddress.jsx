import React, { useState } from 'react'

const ChangeAddress = ({setmodelAddress,setaddress}) => {
  const[newAddress,setnewAddress]=useState("")
  const onClose =()=>{
    setaddress(newAddress)
    setmodelAddress(false)
  }
  return (
    <div>
        <input onChange={(e)=> setnewAddress(e.target.value)} type="text" placeholder='Enter new address' className='border border-gray-400 p-2 w-full mb-4'  />
        <div className='flex justify-end '>
           <button onClick={()=>{setmodelAddress(false)}}  className='bg-gray-500 text-white py-2 px-4 rounded mr-2 hover:bg-red-500'>Cancel</button>
        <button onClick={onClose} className='bg-blue-500 text-white py-2 px-2 rounded cursor-pointer '>Save Address</button> 
        </div>
        
    </div>
  )
}

export default ChangeAddress