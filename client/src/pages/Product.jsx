import { useParams, useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext.jsx'
import placeholder from "../assets/placeholder.jpg"; 

export default function Product() {
    const { product } = useParams() 
    const navigate = useNavigate();
    const [productData, setProductData] = useState(null)
    
    const { addToCart } = useCart()
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch the specific product from API
        fetch(`http://localhost:3000/products/${product}`)
            .then(response => response.json())
            .then(data => {
                setProductData(data)
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching product:', error)
                setLoading(false);
            })
    }, [product]) 

    if (loading) {
    return <h2>Loading product...</h2>;
  }

    const handleAddToCart = () => {
    addToCart(productData)
    alert(`Added ${productData.name} to cart!`)
}

    return (
        <div style={{ padding: '20px' }}>
        <div style={{ marginBottom: '20px' }}>
            <Link to="/" style={{ marginRight: '15px' }}>Home</Link>
            <Link to="/products" style={{ marginRight: '15px' }}>Products</Link>
            <Link to="/cart">Cart</Link>
        </div>
            <h2>{productData.name}</h2>
            
            <div style={{ display: 'flex', gap: '30px' }}>
                <div>
                    <img 
                        src={productData.image_url || placeholder}
                        alt={productData.name}
                        style={{ width: '300px', borderRadius: '8px' }}
                        onError={(e) => {
                        e.currentTarget.src = placeholder; 
                        }}
                    />
                </div>
                
                {/* Product Details */}
                <div>
                    <p>Price: ${productData.price}</p>
                    <p>Description:</p>
                    <p>{productData.description}</p>
                    
                    {/* Add to Cart Button */}
                    <button 
                        onClick={handleAddToCart}
                        style={{
                            backgroundColor: '#646cff',
                            color: 'white',
                            border: 'none',
                            padding: '10px 20px',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            marginTop: '20px',
                            fontSize: '16px'
                        }}
                    >
                        Add to Cart
                    </button>
                    
                    {/* Back to Products */}
                    <button 
                        onClick={() => navigate("/products")}
                        style={{
                            backgroundColor: '#ccc',
                            color: 'black',
                            border: 'none',
                            padding: '10px 20px',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            marginLeft: '10px'
                        }}
                    >← Back to Products
                    </button>
                </div>
            </div>
        </div>
    )
}