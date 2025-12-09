import { useState, useEffect } from 'react'

// Custom hook: guarda el carrito en localStorage y provee helpers
export default function useLocalCart(key = 'tienda_cart') {
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : []
    } catch (e) {
      console.error('Error parsing cart from localStorage', e)
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(cart))
    } catch (e) {
      console.error('Error saving cart to localStorage', e)
    }
  }, [key, cart])

  const addItem = (product, qty = 1) => {
    setCart(prev => {
      const found = prev.find(p => p.id === product.id)
      if (found) {
        return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + qty } : p)
      }
      return [...prev, { ...product, qty }]
    })
  }

  const removeItem = id => setCart(prev => prev.filter(p => p.id !== id))

  const updateQty = (id, qty) => setCart(prev => prev.map(p => p.id === id ? { ...p, qty } : p))

  const clear = () => setCart([])

  const total = cart.reduce((s, p) => s + p.price * p.qty, 0)

  return { cart, addItem, removeItem, updateQty, clear, total }
}