import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterslice'; 
import userReducer from './userslice';
import todoReducer from './todoSlice'; // Import the new reducer

const store = configureStore({
  reducer: {
    counter: counterReducer,
    user: userReducer,
    todos: todoReducer, // Add it here
  },
});

export default store;