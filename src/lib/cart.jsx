import * as React from 'react'

const CartContext = React.createContext(null)

const STORAGE_KEY = 'jj-tailwind-cart'

function load() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    console.warn('[jj] cart load failed', e)
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = React.useState(load)

  React.useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch (e) {
      console.warn('[jj] cart save failed', e)
    }
  }, [items])

  const addItem = React.useCallback((product, size, qty = 1) => {
    setItems((prev) => {
      const key = `${product.id}:${size}`
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      }
      return [
        ...prev,
        { key, id: product.id, slug: product.slug, name: product.name, priceCents: product.priceCents, size, qty, imageRef: product.imageRef },
      ]
    })
  }, [])

  const removeItem = React.useCallback((key) => {
    setItems((prev) => prev.filter((i) => i.key !== key))
  }, [])

  const setQty = React.useCallback((key, qty) => {
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.max(1, qty) } : i)))
  }, [])

  const clear = React.useCallback(() => setItems([]), [])

  const subtotalCents = items.reduce((sum, i) => sum + i.priceCents * i.qty, 0)

  const value = { items, addItem, removeItem, setQty, clear, subtotalCents }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = React.useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
