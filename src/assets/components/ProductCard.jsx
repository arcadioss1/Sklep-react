import React from 'react'
import { Link } from 'react-router-dom'

function ProductCard({ product }) {
  const hasVariants = Array.isArray(product.variants) && product.variants.length > 0

  const displayPrice = hasVariants
    ? Math.min(...product.variants.map((variant) => variant.price))
    : Number(product.price)

  return (
    <Link to={`/product/${product.id}`}>
      <div className="shadow-lg rounded-md cursor-pointer hover:shadow-xl transition">
        <img
          src={product.image}
          alt={product.title}
          className="p-4 w-full object-contain"
        />

        <div className="bg-gray-50 p-4">
          <h2 className="text-lg font-semibold my-4">
            {product.title}
          </h2>

          <p className="text-sm text-zinc-500 border-b-2 pb-4">
            {product.description.length > 75
              ? product.description.substring(0, 75) + "..."
              : product.description}
          </p>

          <div className="flex justify-between mt-4 items-center">
            <p className="text-xl font-semibold">
              {hasVariants && (
                <span className="text-sm text-gray-500 mr-1">od</span>
              )}
              {displayPrice.toFixed(2)} zł
            </p>
            <p className="text-blue-600 hover:underline">
              Zobacz produkt
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default ProductCard
