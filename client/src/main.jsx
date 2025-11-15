import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Routes, Route} from 'react-router'
import './index.css'
import App from './App.jsx'
import Products from './pages/Products.jsx'
import Product from './pages/Product.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path = '/' element={<App />}/>
      <Route path = '/products'>
        <Route index element={<Products/>}/>
        {/* this appends a dynamic route on the back of products i.e. products/3 where you are able to access the 3 using searchParams() in the element */}
        <Route path=':product' element={<Product/>}/>
      </Route>
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
