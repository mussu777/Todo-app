import AsyncStorage from "@react-native-async-storage/async-storage";
import rootReducer from "./rootReducer";
import { configureStore } from "@reduxjs/toolkit";
import persistReducer from "redux-persist/es/persistReducer";
import { FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE } from "redux-persist";
import persistStore from "redux-persist/es/persistStore";


// persistConfig means what to save and where to save
const persistConfig = {
    key: 'root',
    storage: AsyncStorage,
    blacklist: [],
    whitelist: ['todo']
}

// persistedReducer → Wraps rootReducer to enable saving/loading state.
const persistedReducer = persistReducer(persistConfig, rootReducer);

// its a store where we store and fetch data
// Middleware is like a middleman between dispatching an action and updating the Redux store.
// It allows us to:
//  Modify or block actions before they reach the reducer
//  Handle async operations (e.g., API calls, logging, etc.)
//  Prevent errors by checking action types

//  serializableCheck:{
// Redux expects actions & state to be plain JS objects (serializable).
// Redux Persist uses some non-serializable actions like PERSIST, REHYDRATE, etc.
// This ignores those actions so Redux doesn’t throw errors or warnings.}

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
        serializableCheck: {
            ignoredActions: [FLUSH, REGISTER, REHYDRATE, PAUSE, PERSIST, PURGE],
        },
    }),

})

export const persistor = persistStore(store);