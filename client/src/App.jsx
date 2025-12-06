
import './App.css'
import { useCart } from './context/CartContext.jsx' 

function App() {
  const { cartCount } = useCart() 

  return (
    <div>
    <h1>Welcome to your landing page of your shop</h1>
    <nav style={{ marginTop: '20px' }}>
        <a href="/" style={{ marginRight: '15px' }}>Home</a>
        <a href="/products" style={{ marginRight: '15px' }}>Products</a>
        <a href="/cart">Cart ({cartCount})</a> 
    </nav>
</div>
  )
}

export default App
