import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Empty from '../Assets/Empty.jpg'
import { FaTrashAlt } from 'react-icons/fa'
import Modals from '../components/Modals'
import ChangeAddress from '../components/ChangeAddress'
import { removeFromCart, incrementProduct, decrementProduct } from '../Redux/CartSlice'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
  const cart = useSelector((state) => state.cart)
  const [address, setaddress] = useState('main street,0114')
  const [ismodelAddress, setmodelAddress] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  return (
    <div className="container mx-auto py-8 px-5 md:px-16 lg:px-24 mb-20 md:mb-40">
      {cart.products?.length > 0 ? (
        <div>
          <h3 className="text-2xl font-semibold mb-4 text-gray-900">Shopping Cart</h3>

          <div className="flex flex-col md:flex-row md:items-start md:space-x-8 mt-8">
            {/* Left: items */}
            <div className="md:w-2/3">
              {/* Header row */}
              <div className="hidden md:flex justify-between items-center border-b border-gray-200 pb-2 mb-4 text-xs font-semibold tracking-wide text-gray-600">
                <p className="w-1/2">PRODUCT</p>
                <div className="w-1/2 flex justify-end space-x-10">
                  <p>PRICE</p>
                  <p>QUANTITY</p>
                  <p>SUBTOTAL</p>
                  <p>REMOVE</p>
                </div>
              </div>

              {/* Items */}
              <div className="divide-y divide-gray-200 bg-white rounded-lg border border-gray-200 shadow-sm">
                {cart.products?.map((product) => (
                  <div
                    key={product.id}
                    className="flex flex-col md:flex-row md:items-center justify-between p-4"
                  >
                    {/* Product info */}
                    <div className="flex items-center space-x-4 md:w-1/2">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-16 h-16 object-contain rounded bg-white"
                      />
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-gray-900 truncate">
                          {product.name}
                        </h3>
                        {/* Optional: extra info line */}
                        {/* <p className="text-xs text-gray-500">SKU or variant</p> */}
                      </div>
                    </div>

                    {/* Price/qty/subtotal/remove */}
                    <div className="mt-3 md:mt-0 flex items-center md:justify-end md:w-1/2 space-x-6">
                      <p className="w-16 text-sm text-gray-900">${Number(product.price).toFixed(2)}</p>

                      <div className="inline-flex items-center border border-gray-300 rounded">
                        <button
                          onClick={() => dispatch(decrementProduct(product.id))}
                          className="px-2 py-1 text-base font-bold border-r border-gray-300 hover:bg-gray-50 active:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300"
                          aria-label={`Decrease quantity of ${product.name}`}
                        >
                          –
                        </button>
                        <p className="px-3 text-base text-gray-900">{product.quantity}</p>
                        <button
                          onClick={() => dispatch(incrementProduct(product.id))}
                          className="px-2 py-1 text-base font-bold border-l border-gray-300 hover:bg-gray-50 active:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300"
                          aria-label={`Increase quantity of ${product.name}`}
                        >
                          +
                        </button>
                      </div>

                      <p className="w-20 text-sm font-medium text-gray-900 text-right">
                        ${(product.price * product.quantity).toFixed(2)}
                      </p>

                      <button
                        onClick={() => dispatch(removeFromCart(product.id))}
                        className="text-red-600 hover:text-red-700 p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                        aria-label={`Remove ${product.name}`}
                        title="Remove"
                      >
                        <FaTrashAlt />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: summary */}
            <div className="md:w-1/3 mt-8 md:mt-0">
              <div className="sticky top-6 bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <h3 className="text-base font-semibold mb-5 text-gray-900">Cart Totals</h3>

                <div className="flex justify-between border-b border-gray-200 pb-2 mb-4 text-sm">
                  <span className="text-gray-700">Total Items</span>
                  <span className="font-medium text-gray-900">{cart.totalQuantity ?? 0}</span>
                </div>

                <div className="mb-4 border-b border-gray-200 pb-3">
                  <p className="text-sm font-medium text-gray-900">Shipping</p>
                  <p className="mt-1 text-sm text-gray-700">
                    Shipping to:{' '}
                    <span className="font-semibold text-gray-900">{address}</span>
                  </p>
                  <button
                    className="text-sm text-blue-600 hover:text-blue-700 hover:underline mt-2"
                    onClick={() => {
                      setmodelAddress(true)
                    }}
                  >
                    Change Address
                  </button>
                </div>

                <div className="flex justify-between mb-5">
                  <span className="text-sm text-gray-700">Total Price</span>
                  <span className="text-lg font-semibold text-gray-900">
                    ${Number(cart.totalPrice ?? 0).toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full inline-flex items-center justify-center rounded-md bg-red-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 active:bg-red-800"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>

          {/* Address modal */}
          <Modals ismodelAddress={ismodelAddress} setmodelAddress={setmodelAddress}>
            <ChangeAddress setaddress={setaddress} setmodelAddress={setmodelAddress} />
          </Modals>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16">
          <img src={Empty} alt="Empty cart" className="h-70 w-auto object-contain opacity-90" />
          <p className="mt-4 text-sm text-gray-600">Your cart is empty.</p>
          <button
            onClick={() => navigate('/shop')}
            className="mt-6 inline-flex items-center justify-center rounded-md bg-gray-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
          >
            Go to Shop
          </button>
        </div>
      )}
    </div>
  )
}

export default Cart
