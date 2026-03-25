import React, { useEffect } from 'react'
import { Categories } from '../Assets/mockData.js'
import InfoSection from '../components/InfoSection.jsx'
import Category from '../components/Category.jsx'
import { setProducts } from '../Redux/ProductSlice.jsx'
import { useDispatch, useSelector } from 'react-redux'
import Cardproduct from '../components/Cardproduct.jsx'
import Shop from './Shop.jsx'
import Off_50 from '../Assets/Off_50.avif'
import new_collections from '../Assets/new_collections.js'
import all_product from '../Assets/all_product.js'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const products = useSelector((state) => state.product)

  useEffect(() => {
    dispatch(setProducts(new_collections))
    // dispatch(setProducts(all_product))
  }, [dispatch])

  return (
    <div className="bg-white">
      {/* Top section with sidebar + hero */}
      <div className="mt-2 px-4 md:px-16 lg:px-24">
        <div className="container mx-auto py-4 flex flex-col md:flex-row md:space-x-6">
          {/* Sidebar */}
          <aside className="w-full md:w-3/12">
            <div className="rounded-lg overflow-hidden border border-gray-200 bg-white shadow-sm">
              <div className="bg-red-600 text-white text-xs font-bold px-3 py-3">
                SHOP BY CATEGORIES
              </div>
              <ul className="space-y-3 bg-gray-50 p-3">
                {Categories.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center text-sm font-medium text-gray-800 hover:text-red-600 transition-colors"
                  >
                    <span className="w-2 h-2 border border-red-500 rounded-full mr-2"></span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="p-3 border-t border-gray-200">
                <img
                  src={Off_50}
                  alt="Limited offer"
                  className="w-full h-40 object-cover rounded-md"
                />
              </div>
            </div>
          </aside>

          {/* Hero */}
          <section className="w-full md:w-9/12 mt-6 md:mt-0 relative">
            <div className="relative rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm">
              {/* Use your banner asset; ensure the path resolves in your bundler */}
              <img
                src="./src/Assets/banner.2.png"
                alt="Welcome banner"
                className="w-full h-[380px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-white/30 to-transparent pointer-events-none"></div>
              <div className="absolute top-10 left-8 text-red-600">
                <h2 className="text-3xl md:text-4xl font-extrabold drop-shadow-sm">
                  WELCOME TO Z-SHOP
                </h2>
                <p className="text-lg md:text-xl mt-2.5 font-medium text-gray-900">
                  MILLIONS + PRODUCTS
                </p>
                <button
                  onClick={() => {
                    navigate('/shop')
                  }}
                  className="mt-4 inline-flex items-center justify-center rounded-xl bg-red-600 px-8 py-2 text-sm font-semibold text-white shadow-sm transition-transform hover:bg-red-700 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                >
                  SHOP NOW
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Info + category sections */}
        <div className="container mx-auto">
          <InfoSection />
          <Category />
        </div>

        {/* Top products */}
        <div className="container mx-auto py-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-gray-900">
            Top Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {products?.product.map((items) => (
              <Cardproduct items={items} key={items.id} />
            ))}
          </div>
        </div>
      </div>
      

      {/* Full shop section below the home content */}
      {/* <Shop /> */}
    </div>
  )
}

export default Home


