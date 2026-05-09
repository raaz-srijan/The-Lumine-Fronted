/* eslint-disable @typescript-eslint/no-explicit-any */

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import userReducer from "./userSlice";
import { persistReducer, persistStore } from "redux-persist";
import storageEngine from "redux-persist/lib/storage";

const rootReducer = combineReducers({
  user: userReducer,
});

const storage = (storageEngine as any)?.default || storageEngine;

const persistConfig = {
  key: "lumine-root",
  storage: storage,
  whitelist: ["user"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE", "persist/REGISTER", "persist/FLUSH", "persist/PAUSE", "persist/PURGE"],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;