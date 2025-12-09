import React from 'react'
import { Link } from 'react-router-dom'
import PRODUCTS from '../data/products'
import ProductCard from './ProductCard'

export default function Home() {
  const featured = PRODUCTS.slice(0, 3)

  return (
    <section className="home">
      <div className="home__hero">
        <h1 className="home__title">Bienvenido a Chito's Store</h1>
        <p className="home__subtitle">Los mejores productos al mejor precio</p>
        <Link to="/products" className="home__cta">Ver productos</Link>
      </div>

      <div className="home__featured">
        <h2 className="home__heading">Productos destacados</h2>
        <div className="home__list">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  )
}