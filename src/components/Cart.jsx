import React from 'react'
import { Link } from 'react-router-dom'
import useLocalCart from '../hooks/useLocalCart'
import "../styles/cart.css"

export default function Cart() {
  const { cart, removeItem, updateQty, clear, total } = useLocalCart()

  if (cart.length === 0) return (
    <section className="cart">
      <h2 className="cart__title">Tu carrito</h2>
      <p>El carrito está vacío.</p>
      <Link to="/product">Ir a productos</Link>
    </section>
  )

  return (
    <section className="cart">
      <h2 className="cart__title">Tu carrito</h2>
      <ul className="cart__list">
        {cart.map(item => (
          <li key={item.id} className="cart__item">
            <div className="cart__thumb"><img src={item.image} alt={item.name} /></div>
            <div className="cart__info">
              <div className="cart__name">{item.name}</div>
              <div className="cart__controls">
                <input type="number" value={item.qty} min={1} onChange={e => updateQty(item.id, Number(e.target.value))} />
                <button onClick={() => removeItem(item.id)}>Eliminar</button>
              </div>
            </div>
            <div className="cart__price">${(item.price * item.qty).toFixed(2)}</div>
          </li>
        ))}
      </ul>

      <div className="cart__summary">
        <div>Total: ${total.toFixed(2)}</div>
        <Link to="/checkout" className="cart__checkout">Ir a pagar</Link>
        <button onClick={clear} className="cart__clear">Vaciar carrito</button>
      </div>
    </section>
  )
}