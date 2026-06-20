import Form from "./Form.jsx";
import Weather from "./Weather.jsx";
import {useDispatch} from "react-redux";
import {fetchWeather} from "../actions/weatherAction.js";

const Data = () => {
    const dispatch = useDispatch();

    const getWeather = city => {
        dispatch(fetchWeather(city));
    }

    return (
        <div>
            <Form getWeather={getWeather}/>
            <Weather/>
        </div>
    )
}

export default Data;