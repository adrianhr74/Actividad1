import React from 'react'

// Mock de pedidos (en una app real vendrían desde el backend)
const MOCK_ORDERS = [
  { id: 'o1', date: '2025-11-01', total: 129.99, status: 'Entregado' },
  { id: 'o2', date: '2025-11-15', total: 79.5, status: 'En camino' }
]

export default function Orders() {
  return (
    <section className="orders">
      <h2>Mis pedidos</h2>
      <ul>
        {MOCK_ORDERS.map(o => (
          <li key={o.id}>{o.id} - {o.date} - ${o.total.toFixed(2)} - {o.status}</li>
        ))}
      </ul>
    </section>
  )
}