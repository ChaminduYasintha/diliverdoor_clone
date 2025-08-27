import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  restaurantId: null,
  restaurantName: '',
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const { dish, restaurantId, restaurantName } = action.payload;
      
      // If adding to a different restaurant, clear the cart
      if (state.restaurantId && state.restaurantId !== restaurantId) {
        state.items = [];
        state.restaurantId = restaurantId;
        state.restaurantName = restaurantName;
      } else if (!state.restaurantId) {
        state.restaurantId = restaurantId;
        state.restaurantName = restaurantName;
      }

      const existingItem = state.items.find(item => item.id === dish.id);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          ...dish,
          quantity: 1,
        });
      }
    },
    
    removeItem: (state, action) => {
      const { dishId } = action.payload;
      state.items = state.items.filter(item => item.id !== dishId);
      
      // If cart is empty, clear restaurant info
      if (state.items.length === 0) {
        state.restaurantId = null;
        state.restaurantName = '';
      }
    },
    
    updateQuantity: (state, action) => {
      const { dishId, quantity } = action.payload;
      const item = state.items.find(item => item.id === dishId);
      
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(item => item.id !== dishId);
        } else {
          item.quantity = quantity;
        }
      }
      
      // If cart is empty, clear restaurant info
      if (state.items.length === 0) {
        state.restaurantId = null;
        state.restaurantName = '';
      }
    },
    
    clearCart: (state) => {
      state.items = [];
      state.restaurantId = null;
      state.restaurantName = '';
    },
    
    setRestaurant: (state, action) => {
      const { restaurantId, restaurantName } = action.payload;
      state.restaurantId = restaurantId;
      state.restaurantName = restaurantName;
    }
  },
});

// Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectCartRestaurant = (state) => ({
  id: state.cart.restaurantId,
  name: state.cart.restaurantName,
});
export const selectCartItemCount = (state) => 
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
export const selectCartTotal = (state) => 
  state.cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
export const selectIsCartEmpty = (state) => state.cart.items.length === 0;

export const { 
  addItem, 
  removeItem, 
  updateQuantity, 
  clearCart, 
  setRestaurant 
} = cartSlice.actions;

export default cartSlice.reducer;
