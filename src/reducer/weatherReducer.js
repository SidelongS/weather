import {SET_WEATHER, SET_MESSAGE} from "../actions/weatherAction.js";

const initialState = {
    weatherInfo: {},
    message: 'Enter city name'
}

export const weatherReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_WEATHER:
            return {...state, weatherInfo: action.payload};
        case SET_MESSAGE:
            return {...state, message: action.payload};
        default:
            return state;
    }
}