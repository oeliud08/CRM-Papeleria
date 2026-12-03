import { useState } from 'react'
import Layout from './components/layout/Layout'
import Login from './pages/Login'
import ProductCard from './components/sales/ProductCard'

function App() {
  const [active, setActive] = useState("Ventas")

  return (
    <ProductCard
      product={products[0]}
      onAddToCart={(p) => console.log("Agregar al carrito:", p.name)}
    />
  )
}

export default App