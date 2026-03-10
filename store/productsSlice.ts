import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import productsData from '@/data/products.json';

interface Product {
  id: string;
  title: string;
  slug: string;
  category: string;
  image: string;
  price: string;
  description: string;
}

interface ProductsState {
  items: Product[];
  searchQuery: string;
}

const initialState: ProductsState = {
  items: productsData,
  searchQuery: '',
};

export const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
  },
});

export const { setSearchQuery } = productsSlice.actions;
export default productsSlice.reducer;
