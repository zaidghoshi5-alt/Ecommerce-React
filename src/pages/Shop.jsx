// import React, { useEffect } from 'react'
// import { useSelector ,useDispatch} from 'react-redux'
// import { setProducts } from '../Redux/ProductSlice.jsx'
// import all_product from '../Assets/all_product.js'
// import Cardproduct from '../components/Cardproduct.jsx'
// import new_collections from '../Assets/new_collections.js'

// const Shop = () => {
//     const dispatch = useDispatch()

//      const products = useSelector(state=>state.product)
//      useEffect(()=>{
//     dispatch(setProducts(all_product))
//     //  dispatch(setProducts(new_collections))
//   },[])
//   return (
//      <div className=' mx-auto py-12  px-4 md:px-16 lg:px24'>
//         <h2 className='text-3xl font-bold mb-6 text-center'>Shop</h2>
//        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer'>
//         {products.product.map((items)=>(
//           <Cardproduct items={items} key={items.id} />
       

//         ))}
//         </div> 
//     </div>
//   )
// }

// export default Shop


import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setProducts } from '../Redux/ProductSlice.jsx'
import all_product from '../Assets/all_product.js'
import Cardproduct from '../components/Cardproduct.jsx'
import Category from '../components/Category.jsx'
// import new_collections from '../Assets/new_collections.js'

const Shop = () => {
  const dispatch = useDispatch()
  const products = useSelector((state) => state.product)

  useEffect(() => {
    dispatch(setProducts(all_product))
    // dispatch(setProducts(new_collections))
  }, [dispatch])

  return (
    
    <div className="container mx-auto py-12 px-4 md:px-16 lg:px-24">
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Categories</h2>
      <Category/>
      
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">All Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {products?.product?.map((items) => (
          <Cardproduct items={items} key={items.id} />
        ))}
      </div>
    </div>
  )
}

export default Shop
