import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./reducer";
import storage from "redux-persist/lib/storage"
import { persistReducer, persistStore } from "redux-persist";

const persistConfig = {
    key: "root",
    storage
}
const persistedReducer = persistReducer(persistConfig, rootReducer)
let store = configureStore({
    reducer: persistedReducer,
});
let persistor = persistStore(store);
// eslint-disable-next-line import/no-anonymous-default-export
export { store, persistor }
