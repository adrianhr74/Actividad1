import React from 'react'
import useLocalCart from '../hooks/useLocalCart'
import { useNavigate } from 'react-router-dom'

export default function Checkout() {
  const { cart, clear, total } = useLocalCart()
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    // Simular creación de pedido
    alert('Pago simulado realizado. Total: $' + total.toFixed(2))
    clear()
    navigate('/orders')
  }

  return (
    <section className="checkout">
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit}>
        <label>Nombre completo: <input required /></label>
        <label>Dirección: <input required /></label>
        <label>Método de pago: <select><option>Tarjeta</option><option>PayPal</option></select></label>
        <button type="submit">Pagar ${total.toFixed(2)}</button>
      </form>
    </section>
  )
}