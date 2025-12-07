import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Checkout() {
    const navigate = useNavigate()
    const { cart, cartCount, clearCart } = useCart()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [address, setAddress] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        
        const orderData = {
            customer_name: name,
            email: email,
            address: address,
            items: cart
        }

        // Send to server
        fetch('http://localhost:3000/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        })
        .then(res => res.json())
        .then(data => {
            alert('Order placed!')
            clearCart()
            navigate('/')
        })
        .catch(err => {
            console.error(err)
            alert('Error placing order')
        })
    }

    return (
        <div style={{ padding: '20px' }}>
        <div style={{ marginBottom: '20px' }}>
                <Link to="/">Home</Link>  
                <Link to="/products" style={{ margin: '0 10px' }}>Products</Link>  
                <Link to="/cart">Cart</Link>
            </div>

            <h1>Checkout</h1>
            
            {/* Order Info */}
            <div style={{ background: '#f5f5f5', padding: '15px', marginBottom: '20px' }}>
                <p>Items: {cartCount}</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        style={{ width: '100%', padding: '10px' }}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ width: '100%', padding: '10px' }}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <textarea
                        placeholder="Shipping Address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                        rows="3"
                        style={{ width: '100%', padding: '10px' }}
                    />
                </div>

                {/* Buttons */}
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                        type="button"
                        onClick={() => navigate('/cart')}
                        style={{ padding: '10px 20px', background: '#ccc' }}
                    > Back
                    </button>
                    
                    <button
                        type="submit"
                        style={{ padding: '10px 20px', background: '#646cff', color: 'white', flex: 1 }}
                    >Place Order
                    </button>
                </div>
            </form>
        </div>
    )
}