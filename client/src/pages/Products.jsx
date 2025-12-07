
import { useState, useEffect } from 'react'
import placeholder from '../assets/placeholder.jpg' 
import { Link, useNavigate } from 'react-router-dom'

export default function Products() {

    const [products, setProducts] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        // Fetch products from API
        fetch('http://localhost:3000/products')
            .then(response => response.json())
            .then(data => {
                setProducts(data)
            })
            .catch(error => {
                console.error('Error fetching products:', error)
            })
    }, [])


    return (

        <div>
        <div style={{ marginBottom: '20px' }}>
            <Link to="/" style={{ marginRight: '15px' }}>Home</Link>
            <Link to="/products" style={{ marginRight: '15px' }}>Products</Link>
            <Link to="/cart">Cart</Link>
        </div>
            <h1>Our Products</h1>
            
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                    {products.map(product => (
                        <div 
                            key={product.id} 
                            style={{
                                border: '1px solid #ccc',
                                padding: '15px',
                                borderRadius: '8px',
                                width: '200px'
                            }}
                        >
                            <h3>{product.name}</h3>
                            <p>Price: ${product.price}</p>
                            <p>{product.description}</p>
                                <img 
                                    src={product.image_url || placeholder}
                                    alt={product.name}
                                    style={{ width: '100%', height: '150px'}}
                                    onError={(e) => {
                                    e.currentTarget.src = placeholder  
                                    }}
                                />
                            
                            <button 
                                onClick={() => navigate(`/products/${product.id}`)}
                                style={{ marginTop: '10px' }}
                            >View Details
                            </button>
                        </div>
                    ))}
                </div>
        </div>
    )
}