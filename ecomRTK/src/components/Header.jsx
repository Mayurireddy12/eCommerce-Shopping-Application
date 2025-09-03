import React from 'react'
import logo from '../assets/img.jpeg'
import { FaCartPlus } from "react-icons/fa";
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <div className='flex items-center shadow bg-gray-400 text-xl font-bold text-white'>
        <Link to="/"><img src={logo} alt="E-commerce_Logo" className='w-40 h-25 rounded-full'/></Link>
        <ul className='flex justify-around flex-1'>
            <li><Link to="/men">Men's Category</Link></li>
            <li><Link to="/women">Women's Category</Link></li>
            <li><Link to="/electronics">Electronics</Link></li>
            <li><Link to="/jewellery">Jewellery</Link></li>
            <li><Link to="/cart"><FaCartPlus /></Link></li>
        </ul>
    </div>
  )
}