import {legacy_createStore as createStore, applyMiddleware} from "redux";
import {thunk} from "redux-thunk";
import {weatherReducer} from "./reducer/weatherReducer.js";

export const store = createStore(weatherReducer, applyMiddleware(thunk));