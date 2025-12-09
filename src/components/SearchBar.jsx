import React from 'react'
import { useNavigate, createSearchParams } from 'react-router-dom'

export default function SearchBar() {
  const navigate = useNavigate()
  const [q, setQ] = React.useState('')

  function submit(e) {
    e.preventDefault()
    const params = createSearchParams({ q })
    navigate(`/products?${params.toString()}`)
  }

  return (
    <form className="search" onSubmit={submit}>
      <input className="search__input" value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar productos..." />
      <button className="search__btn" type="submit">Buscar</button>
    </form>
  )
}