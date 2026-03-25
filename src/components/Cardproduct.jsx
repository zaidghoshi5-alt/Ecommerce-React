// import React from 'react'
// import { FaStar } from 'react-icons/fa'
// import { addToCart } from '../Redux/CartSlice'
// import { useDispatch } from 'react-redux'

// const Cardproduct = ({items}) => {
//   let dispatch = useDispatch();
//   const handleaddToCart = (e,items)=>{    //ADD TO CART 
//  e.stopPropagation()
//  e.preventDefault()
//  dispatch(addToCart(items))
//  alert("Item Added Successfully")
 
 
//   }

//   return (
//     <div className='bg-white p4 shadow border border-gray-400 relative
//     transform transition-transform duration-300 hover:scale-105 ' >
     
//           <img src={items.image} alt=""  className='w-full h-90 object-cover mb-2 '/>
//           <h3 className='text-md font-semibold pl-2'>{items.name}</h3>
//           <p className='text-gray-500 pl-2 font-bold'>${items.new_price}</p>
     
//       <div className='flex items-center mt-2 mb-2 pl-2'>
//         <FaStar className='text-yellow-500'/>
//         <FaStar className='text-yellow-500'/>
//         <FaStar className='text-yellow-500'/>
//         <FaStar className='text-yellow-500'/>
//         <FaStar className='text-yellow-500'/>
//       </div>
//       <div onClick={(e)=>{handleaddToCart(e,items)}} className='absolute bottom-4 right-2 items-center justify-center w-8 h-8 bg bg-red-600
//       group text-white text-xl rounded-full hover:w-32 hover:bg-red-700 transition-all'>
//         <span className='pl-2 group-hover:hidden'>+</span>
//         <span className='pl-2 hidden group-hover:block'>Add To Cart</span>
       
//       </div>
     
//     </div>
//   )
// }

// export default Cardproduct
import React from 'react'
import { FaStar } from 'react-icons/fa'
import { addToCart } from '../Redux/CartSlice'
import { useDispatch } from 'react-redux'

const Cardproduct = ({ items }) => {
  const dispatch = useDispatch()

  const handleaddToCart = (e, product) => {
    e.stopPropagation()
    e.preventDefault()
    dispatch(addToCart(product))
    alert('Item Added Successfully')
  }

  return (
    <div
      className="group relative rounded-xl border border-gray-200 bg-white shadow-sm transition-transform duration-300 hover:scale-105"
      role="article"
      aria-label={items?.name}
    >
      {/* Image */}
      <div className="aspect-[4/3] w-full overflow-hidden rounded-t-xl bg-white md:aspect-[4/5] ">
        <img
          src={items?.image}
          alt={items?.name || 'Product image'}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-3">
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">
          {items?.name}
        </h3>
        <p className="mt-1 text-sm font-bold text-gray-900">
          ${Number(items?.new_price ?? 0).toFixed(2)}
        </p>

        {/* Rating */}
        <div className="mt-2 mb-1 flex items-center gap-1 text-yellow-500">
          <FaStar aria-hidden="true" />
          <FaStar aria-hidden="true" />
          <FaStar aria-hidden="true" />
          <FaStar aria-hidden="true" />
          <FaStar aria-hidden="true" />
          <span className="sr-only">5 out of 5 stars</span>
        </div>
      </div>

      {/* Add to Cart: expands on hover */}
      <button
        onClick={(e) => handleaddToCart(e, items)}
        className="absolute bottom-3 right-3 inline-flex items-center justify-center rounded-full bg-red-600 text-white text-sm font-medium transition-all duration-100 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2
                   w-9 h-9 group-hover:w-25 overflow-hidden"
        aria-label={`Add ${items?.name} to cart`}
        title="Add To Cart"
      >
        <span className="px-2 text-lg leading-none group-hover:hidden">+</span>
        <span className="hidden w-full items-center justify-center px-3 group-hover:inline-flex">
          Add To Cart
        </span>
      </button>
    </div>
  )
}

export default Cardproduct
