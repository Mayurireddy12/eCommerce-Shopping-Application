import { createSlice , createAsyncThunk } from "@reduxjs/toolkit";

export const productApiFn = createAsyncThunk('productDetails', async()=>{
    const response = await fetch('https://fakestoreapi.com/products');
    return await response.json()
})

const productApiSlice = createSlice({
    name : 'productApiSlice',
    initialState : {
        isLoading : false,
        items : [],
        error : false
    },
    reducers : {},
    extraReducers : (builder) => {
        builder
        .addCase(productApiFn.pending , (state,action)=>{
            state.isLoading = true;
        })
        .addCase(productApiFn.fulfilled , (state,action)=>{
            state.isLoading = false;
            state.items = action.payload;
        })
        .addCase(productApiFn.rejected , (state,action)=>{
            state.isLoading = false;
            state.error = true;
        })
    }
})

export default productApiSlice.reducer
