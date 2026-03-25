import React from 'react'
import { FaHeadset, FaLock, FaMoneyBillWave, FaShippingFast, FaTag } from 'react-icons/fa'

const InfoSection = () => {


    const infoItems = [
        {
            icon: <FaShippingFast className='text-3xl text-red-600' />,
            title: 'Free Shipping',
            description: 'Get your orders deliverd with no extra cost'
        },
        {
            icon: <FaHeadset className='text-3xl text-red-600' />,
            title: 'Support 24/7',
            description: 'We are here you to assist anytime'
        },
        {
            icon: <FaMoneyBillWave className='text-3xl text-red-600' />,
            title: '100% Money Back',
            description: 'Full refund if you are not satisfied'
        },
        {
            icon: <FaLock className='text-3xl text-red-600' />,
            title: 'Payment Secure',
            description: 'Your payment information save with us'
        },
        {
            icon: <FaTag className='text-3xl text-red-600' />,
            title: 'Discount',
            description: 'Enjoy the best prices on our products'
        },

    ];
    return (
        <div className='bg-white pb-15 pt-20 '>
            <div className='container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4'>
                {infoItems.map((items,index)=>(
                  <div key={index} className='flex flex-col items-center text-center p-4 border  border-gray-300 rounded-lg shadow-md
                  transform transition-transform duration-300 hover:scale-105 cursor-pointer'>{items.icon}
                   <h3 className='mt-4 text-xl font-semibold'>{items.title}</h3>
                  <p className='mt-2 text-gray-700'>{items.description}</p> 
                  </div>
                 
                ))}
            </div>
        </div>
    )

}

export default InfoSection