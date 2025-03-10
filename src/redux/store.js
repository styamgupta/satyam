import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../redux/user/userdata'

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
})