import './App.css';
import { RouterProvider } from "react-router-dom";
import router from './routes'
// import { configureStore } from '@reduxjs/toolkit';
// import { Provider } from 'react-redux'
// import rootReducer from './store/reducer';
// import { store } from './store/store';
import { CountProvider } from './context/CountContext';

function App() {
  return (
    // <Provider store={store}>
      <CountProvider>
        <RouterProvider router={router} />
      </CountProvider>
    // </Provider>
  );
}

export default App;
