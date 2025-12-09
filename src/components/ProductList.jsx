import React from 'react'
import { useSearchParams } from 'react-router-dom'
import PRODUCTS from '../data/products'
import ProductCard from './ProductCard'

export default function ProductList() {
  const [params] = useSearchParams()
  const q = params.get('q')?.toLowerCase() || ''

  const [products, setProducts] = React.useState([])

  React.useEffect(() => {
    // Simular fetching de mocks
    setTimeout(() => setProducts(PRODUCTS), 300)
  }, [])

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  )

  return (
    <section className="products">
      <h2 className="products__title">Catálogo</h2>
      <div className="products__grid">
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  )
}