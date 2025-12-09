import React from 'react'
import { Link } from 'react-router-dom'
import "../styles/product.css"

export default function ProductCard({ product }) {
  return (
          <article className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.short}</p>
            <span>${product.price}</span>
            <Link to={`/product/${product.id}`}>Ver más</Link>
          </article>

  )
}