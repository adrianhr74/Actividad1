import React from 'react'

export default function Returns() {
  const [orderId, setOrderId] = React.useState('')
  const [reason, setReason] = React.useState('')

  function handleSubmit(e) {
    e.preventDefault()
    alert('Solicitud de devolución registrada para: ' + orderId)
    setOrderId('')
    setReason('')
  }

  return (
    <section className="returns">
      <h2>Solicitar devolución</h2>
      <form onSubmit={handleSubmit}>
        <label>ID de pedido: <input value={orderId} onChange={e => setOrderId(e.target.value)} required /></label>
        <label>Motivo: <textarea value={reason} onChange={e => setReason(e.target.value)} required /></label>
        <button type="submit">Enviar solicitud</button>
      </form>
    </section>
  )
}