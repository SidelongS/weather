import {configureStore} from "@reduxjs/toolkit";
import weatherInfo from "../features/weather/weatherSlice";

export const store = configureStore({
    reducer: {
        weatherInfo
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;