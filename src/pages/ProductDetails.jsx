import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../assets/features/cart/cartSlice'

function ProductDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()

  const product = useSelector((state) =>
    state.product.items.find((p) => p.id === parseInt(id))
  )

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Produkt nie znaleziony</h2>
          <Link to="/" className="text-blue-600 hover:text-blue-800">
            Wróć na stronę główną
          </Link>
        </div>
      </div>
    )
  }

  const hasVariants = Array.isArray(product.variants)
  const [selectedVariant, setSelectedVariant] = useState(
    hasVariants ? product.variants[0] : null
  )

  const handleAddToCart = () => {
    if (hasVariants) {
      dispatch(
        addToCart({
          ...product,
          variant: selectedVariant,
          price: selectedVariant.price,
        })
      )
    } else {
      dispatch(
        addToCart({
          ...product,
          price: Number(product.price),
        })
      )
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
        {/* ZDJĘCIE */}
        <div className="shadow-md p-4 rounded w-full max-w-[600px]">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-auto object-contain"
          />
        </div>

        {/* DANE PRODUKTU */}
        <div className="w-full max-w-xl">
          <h1 className="text-3xl font-bold mb-4">{product.title}</h1>

          <p className="text-gray-600 mb-6">{product.description}</p>

          {/* CENA */}
          <div className="mb-6">
            <span className="text-3xl font-bold">
              {hasVariants
                ? selectedVariant.price.toFixed(2)
                : Number(product.price).toFixed(2)}{' '}
              zł
            </span>
          </div>

          {/* WARIANTY */}
          {hasVariants && (
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Wariant</h3>
              <div className="flex gap-3 flex-wrap">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-4 py-2 rounded-md border transition
                      ${
                        selectedVariant.id === variant.id
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-gray-300 hover:bg-gray-100'
                      }
                    `}
                  >
                    {variant.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* KATEGORIA */}
          <div className="mb-6">
            <h3 className="font-semibold mb-2">Kategoria</h3>
            <span className="inline-block bg-gray-200 rounded-full px-3 py-1">
              {product.category}
            </span>
          </div>

          {/* PRODUCENT */}
          <div className="mb-6">
            <h3 className="font-semibold mb-2">Producent</h3>
            <span className="inline-block bg-gray-200 rounded-full px-3 py-1">
              {product.producer}
            </span>
          </div>

          {/* DODAJ DO KOSZYKA */}
          <button
            onClick={handleAddToCart}
            className="w-full md:w-auto bg-zinc-200 px-8 py-3 rounded-md flex items-center justify-center gap-2 hover:bg-zinc-300"
          >
            <ShoppingCart />
            Dodaj do koszyka
          </button>

          {/* POWRÓT */}
          <div className="mt-6">
            <Link to="/" className="text-blue-600 hover:text-blue-800">
              ← Wróć do produktów
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
