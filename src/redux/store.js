import { configureStore } from '@reduxjs/toolkit'
import userReducer from '../redux/user/userdata'

export const store = configureStore({
  reducer: {
    user: userReducer, // ✅ Ensure user slice is added
  },
})