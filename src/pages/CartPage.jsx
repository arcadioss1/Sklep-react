import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import {
  removeFromCart,
  updateQuantity,
  setDelivery
} from '../assets/features/cart/cartSlice'

const CartPage = () => {
  const dispatch = useDispatch()

  const { items: cartItems, deliveryMethod, deliveryCost } = useSelector(
    (state) => state.cart
  )

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const totalWithDelivery = total + deliveryCost

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h2>Twój koszyk jest pusty</h2>
        <Link to="/" className="inline-block bg-zinc-200 px-6 py-2 rounded-lg">
          Kontynuuj zakupy
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-8">Twój koszyk</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* PRODUKTY */}
        <div className="lg:col-span-2 shadow-md p-4 rounded-md">
          {cartItems.map((item) => {
            const hasVariant = !!item.variant

            return (
              <div
                key={`${item.id}-${hasVariant ? item.variant.id : 'simple'}`}
                className="flex items-center gap-4 py-4 border-b"
              >
                <Link to={`/product/${item.id}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-cover rounded"
                  />
                </Link>

                <div className="flex-1">
                  <Link
                    to={`/product/${item.id}`}
                    className="font-semibold hover:text-blue-600"
                  >
                    {item.title}
                  </Link>

                  {hasVariant && (
                    <p className="text-sm text-gray-500">
                      Wariant: {item.variant.name}
                    </p>
                  )}

                  <p className="text-gray-400">{item.price} zł</p>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            variantId: hasVariant ? item.variant.id : undefined,
                            quantity: Math.max(1, item.quantity - 1),
                          })
                        )
                      }
                    >
                      <Minus size={16} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            variantId: hasVariant ? item.variant.id : undefined,
                            quantity: item.quantity + 1,
                          })
                        )
                      }
                    >
                      <Plus size={16} />
                    </button>

                    <button
                      className="ml-4 text-red-500"
                      onClick={() =>
                        dispatch(
                          removeFromCart({
                            id: item.id,
                            variantId: hasVariant ? item.variant.id : undefined,
                          })
                        )
                      }
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="font-bold">
                  {(item.price * item.quantity).toFixed(2)} zł
                </div>
              </div>
            )
          })}
        </div>

        {/* PODSUMOWANIE */}
        <div className="bg-white shadow-md p-6 rounded-md">
          <h3 className="text-xl font-bold mb-4">Podsumowanie zamówienia</h3>

          <div className="mb-4">
            <p className="font-semibold mb-2">Dostawa</p>

            <label className="flex justify-between items-center p-2 cursor-pointer">
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryMethod === 'pickup'}
                  onChange={() => dispatch(setDelivery('pickup'))}
                />
                <span>Odbiór własny</span>
              </div>
              <span>0 zł</span>
            </label>

            <label className="flex justify-between items-center p-2 cursor-pointer">
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryMethod === 'courier'}
                  onChange={() => dispatch(setDelivery('courier'))}
                />
                <span>Kurier</span>
              </div>
              <span>20 zł</span>
            </label>
          </div>

          <div className="flex justify-between mb-2">
            <span>Suma</span>
            <span>{total.toFixed(2)} zł</span>
          </div>

          <div className="flex justify-between mb-2">
            <span>Dostawa</span>
            <span>{deliveryCost.toFixed(2)} zł</span>
          </div>

          <div className="border-t pt-2 font-bold flex justify-between mb-4">
            <span>Razem</span>
            <span>{totalWithDelivery.toFixed(2)} zł</span>
          </div>

          <Link
            to="/zamowienie"
            className="w-full bg-zinc-200 px-6 py-3 rounded-lg text-center"
          >
            Kontynuuj zamówienie
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CartPage
