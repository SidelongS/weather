import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {API_KEY, baseUrl} from "../../utils/constant";
import type {WeatherApiResponse, WeatherInfo, WeatherState} from "../../utils/types.ts";

const initialState: WeatherState = {
    data: null,
    status: 'idle',
    message: 'Enter city name'
}

export const fetchWeather = createAsyncThunk<WeatherInfo, string>(
    'weather/fetchWeather',
    async (city) => {
        const response = await fetch(`${baseUrl}/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
        if (!response.ok) {
            throw new Error('City not found');
        }
        const data: WeatherApiResponse = await response.json();
        return {
            country: data.sys.country,
            city: data.name,
            temp: data.main.temp,
            pressure: data.main.pressure,
            sunset: new Date(data.sys.sunset * 1000)
        };
    }
);

const weatherSlice = createSlice({
    name: "weather",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchWeather.pending, (state) => {
                state.status = 'loading';
                state.message = '';
            })
            .addCase(fetchWeather.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.data = action.payload;
                state.message = '';
            })
            .addCase(fetchWeather.rejected, (state) => {
                state.status = 'failed';
                state.data = null;
                state.message = 'Enter correct city name';
            });
    }
});

export default weatherSlice.reducer;