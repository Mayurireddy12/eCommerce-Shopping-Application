import React from 'react'
import { Routes , Route } from 'react-router-dom'
import Home from '../pages/Home'
import MenCategory from '../pages/MenCategory'
import WomenCategory from '../pages/WomenCategory'
import Electronics from '../pages/Electronics'
import Jewellery from '../pages/Jewellery'
import Cart from '../pages/Cart'
import ProductDetails from '../components/ProductDetails'

export default function Navigation() {
  return (
    <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/men" element={<MenCategory/>} />
        <Route path="/women" element={<WomenCategory/>} />
        <Route path="/electronics" element={<Electronics/>} />
        <Route path="/jewellery" element={<Jewellery/>} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/:id" element={<ProductDetails/>} />
    </Routes>
  )
}
