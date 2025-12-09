import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import PRODUCTS from '../data/products'
import useLocalCart from '../hooks/useLocalCart'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useLocalCart()

  const [product, setProduct] = React.useState(null)
  const [qty, setQty] = React.useState(1)

  React.useEffect(() => {
    const p = PRODUCTS.find(x => x.id === id)
    setProduct(p || null)
  }, [id])

  if (!product) return <div className="product-detail">Producto no encontrado</div>

  function handleAdd() {
    addItem(product, Number(qty))
    navigate('/cart')
  }

  return (
    <section className="product-detail">

      <img 
        src={product.image} 
        alt={product.name} 
        className="product-detail__image"
      />


      <div className="product-detail__info">
        <h2 className="product-detail__title">{product.name}</h2>
        <p className="product-detail__brand">{product.brand}</p>
        <p className="product-detail__long">{product.long}</p>
        <div className="product-detail__actions">
          <label>
            Cantidad:
            <input type="number" value={qty} min={1} onChange={e => setQty(e.target.value)} />
          </label>
          <button onClick={handleAdd}>Añadir al carrito - ${product.price.toFixed(2)}</button>
        </div>
      </div>
    </section>
  )
}