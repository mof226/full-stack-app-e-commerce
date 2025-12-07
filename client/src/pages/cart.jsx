import { useCart } from '../context/CartContext.jsx' 
import { Link, useNavigate } from 'react-router-dom'

export default function Cart() {
    const { 
        cart, 
        cartCount, 
        cartTotal, 
        removeFromCart, 
        updateQuantity
    } = useCart()

    const navigate = useNavigate()

    // Calculate totals
    const subtotal = cartTotal
    const tax = subtotal * 0.08
    const total = subtotal + tax


    return (
        <div>
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <Link to="/" style={{ marginRight: '15px' }}>Home</Link>
            <Link to="/products" style={{ marginRight: '15px' }}>Products</Link>
            <Link to="/cart">Cart</Link>
        </div>
             <h1>Shopping Cart ({cartCount} items)</h1>
            
            {cart.length === 0 ? (
                <p>Your cart is empty.</p>) : 
                (
                <>
                {/* Cart Items */}
                <div>
                    {cart.map(item => {
                    const price = Number(item.price) || 0
                return (
                <div
                    key={item.id}
                    style={{
                    display: 'flex',
                    alignItems: 'center',
                    borderBottom: '1px solid #ccc',
                    padding: '15px 0'
                  }}
                >
                  {/* Item Info */}
                  <div style={{ flex: 2 }}>
                    <h3 style={{ margin: 0 }}>{item.name}</h3>
                    <p style={{ margin: 0 }}>Price: ${price.toFixed(2)}</p>
                  </div>

                  {/* Quantity Controls */}
                  <div style={{ flex: 1 }}>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      style={{ padding: '5px 10px' }}
                    > -
                    </button>
                    <span style={{ margin: '0 10px' }}>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      style={{ padding: '5px 10px' }}
                    > +
                    </button>
                  </div>

                  {/* Subtotal */}
                  <div style={{ flex: 1 }}>
                    ${(price * item.quantity).toFixed(2)}
                  </div>

                  {/* Remove Button */}
                  <div style={{ flex: 0.5 }}>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      style={{
                        backgroundColor: '#ff4444',
                        color: 'white',
                        border: 'none',
                        padding: '5px 10px',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    > Remove
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Cart Summary */}
          <div
            style={{
              marginTop: '30px',
              padding: '20px',
              backgroundColor: '#f5f5f5',
              borderRadius: '8px'
            }}
          >
            <h2>Order Summary</h2>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Subtotal ({cartCount} items):</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Tax (8%):</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <hr />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '1.2em'
              }}
            >
              Total:${total.toFixed(2)}
            </div>

            <div style={{ marginTop: '20px' }}>
                    <button 
                        onClick={() => navigate('/checkout')}
                        style={{ background: '#646cff', color: 'white', padding: '10px 20px', border: 'none', width: '100%' }}
                        >Proceed to Checkout
                    </button>
            </div>
          </div>
        </>
      )}

      {/* Continue Shopping Link */}
      <div style={{ marginTop: '20px' }}>
        <Link to="/products" style={{ color: '#646cff'}}>
          ← Continue Shopping
        </Link>
      </div>
    </div>
  )
}