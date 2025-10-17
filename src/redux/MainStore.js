import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../redux/counter/counterSlice'
import todoReducer from '../redux/Todo/todoSlice'


export const store = configureStore({
  reducer: {
    counter: counterReducer,
    todo:todoReducer
},
})