import { configureStore } from '@reduxjs/toolkit'
import productReducer from './product'
import productApiReducer from './product-store'

export const store = configureStore({
    reducer:{
        cartItems : productReducer,
        productItems : productApiReducer
    }
});