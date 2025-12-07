import './App.css'
import { Link } from 'react-router-dom'
import { useCart } from './context/CartContext.jsx' 

function App() {
  const { cartCount } = useCart() 

  return (
    <div>
    <h1>Welcome to our shop</h1>
    <nav style={{ marginTop: '20px' }}>
        <Link to="/" style={{ marginRight: '15px' }}>Home</Link>
        <Link to="/products" style={{ marginRight: '15px' }}>Products</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
    </nav>
</div>
  )
}

export default App
