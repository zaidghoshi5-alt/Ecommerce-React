import React from 'react'
import { useNavigate } from 'react-router-dom'

const Order = ({ order }) => {
  const navigate = useNavigate()
  return (
    <div className="container mx-auto py-8 px-4 md:px-16 lg:px-24">
      <h2 className="text-2xl font-semibold mb-2 text-gray-900">Thank you for your order!</h2>
      <p className="text-sm mb-6 text-gray-600">
        Your order has been placed successfully. An email confirmation will arrive shortly.
      </p>

      <div className="flex flex-col gap-6">
        {/* Order summary card */}
        <div className="rounded-lg border border-gray-200 bg-gray-100 shadow-sm">
          <div className="border-b border-gray-200 px-4 py-3 sm:px-6">
            <h3 className="text-base font-semibold text-gray-900">Order Summary</h3>
            <p className="text-sm text-gray-600 mt-1">
              Order Number: <span className="font-medium text-gray-900">{order?.orderNumber}</span>
            </p>
          </div>

          <div className="px-4 py-4 sm:px-6">
            {/* Shipping */}
            <div className="mb-5">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Shipping Information</h4>
              <div className="text-sm text-gray-700 space-y-1">
                <p>{order?.shippingDetails?.name}</p>
                <p>{order?.shippingDetails?.address}</p>
                <p>{order?.shippingDetails?.city}</p>
                <p>{order?.shippingDetails?.zip}</p>
              </div>
            </div>

            {/* Items */}
            <div className="mb-5">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Items Ordered</h4>
              <div className="space-y-3">
                {order?.products?.length ? (
                  order.products.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between rounded-md border border-gray-200 bg-gray-50 px-3 py-2"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                        <p className="text-xs text-gray-600">
                          Qty: {product.quantity} • Price: ${product.price}
                        </p>
                      </div>
                      <div className="text-sm font-semibold text-gray-900">
                        ${product.price * product.quantity}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500">No items found.</p>
                )}
              </div>
            </div>

            {/* Total */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-4">
              <span className="text-sm text-gray-700">Total Price</span>
              <span className="text-lg font-semibold text-gray-900">
                ${Number(order?.totalPrice ?? 0).toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md bg-red-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 active:bg-red-800"
          onClick={()=>navigate('/')}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  )
}

export default Order
