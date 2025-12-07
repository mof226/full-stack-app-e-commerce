import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Products from './pages/Products.jsx'
import Product from './pages/Product.jsx'
import Cart from './pages/cart.jsx'
import Checkout from './pages/checkout.jsx'
import { CartProvider } from './context/CartContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
    <BrowserRouter>
    <Routes>
      <Route path = '/' element={<App />}/>
      <Route path = '/products'>
        <Route index element={<Products/>}/>
        {/* this appends a dynamic route on the back of products i.e. products/3 where you are able to access the 3 using searchParams() in the element */}
        <Route path=':product' element={<Product/>}/>
      </Route>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/checkout' element={<Checkout/>}/> 
    </Routes>
    </BrowserRouter>
    </CartProvider>
  </StrictMode>,
)
