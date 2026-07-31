import { createSlice, PayloadAction } from '@reduxjs/toolkit';
interface CartItem { id: string; name: string; price: number; quantity: number; }
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] as CartItem[] },
  reducers: {
    addItem(state, action: PayloadAction<CartItem>) {
      const ex = state.items.find(i => i.id === action.payload.id);
      if (ex) ex.quantity += 1; else state.items.push({ ...action.payload, quantity: 1 });
    },
    removeItem(state, action: PayloadAction<string>) { state.items = state.items.filter(i => i.id !== action.payload); },
    clearCart(state) { state.items = []; },
  },
});
export const { addItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
