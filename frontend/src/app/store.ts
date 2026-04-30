import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/slices/authSlice';
import productsReducer from '../features/products/slices/productsSlice';
import cartReducer from '../features/cart/slices/cartSlice';
import ordersReducer from '../features/orders/slices/ordersSlice';
import userReducer from '../features/user/slices/userSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    cart: cartReducer,
    orders: ordersReducer,
    user: userReducer,
  },
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
