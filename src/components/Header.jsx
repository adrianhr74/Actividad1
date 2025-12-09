import React from 'react'
import { Link } from 'react-router-dom'
import SearchBar from './SearchBar'
import "../styles/header.css"

export default function Header() {
  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__brand">Inicio</Link>
        <nav className="header__nav">
          <Link to="/products" className="header__link">Productos</Link>
          <Link to="/orders" className="header__link">Mis pedidos</Link>
          <Link to="/returns" className="header__link">Devoluciones</Link>
        </nav>
        <SearchBar />
        <div className="header__actions">
          <Link to="/cart" className="header__cart">Carrito</Link>
          <Link to="/login" className="header__login">Login</Link>
        </div>
      </div>
    </header>
  )
}