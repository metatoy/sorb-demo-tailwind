import * as React from 'react'
import { Routes, Route } from 'react-router-dom'
import { NavBar } from '@/components/site/NavBar'
import { Footer } from '@/components/site/Footer'
import { Home } from '@/pages/Home'
import { Product } from '@/pages/Product'
import { Shop } from '@/pages/Shop'
import { Cart } from '@/pages/Cart'
import { Checkout } from '@/pages/Checkout'
import { Account } from '@/pages/Account'

export function App() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <NavBar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/account" element={<Account />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
