import Form from "./Form.jsx"
import Weather from "./Weather.jsx";
import {API_KEY, baseUrl} from "../utils/constant.js";
import {useState} from "react";

const Data = () => {
    const [weatherInfo, setWeatherInfo] = useState({});
    const [message, setMessage] = useState('Enter city name');
    const getWeather = city => {
        fetch(`${baseUrl}/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
            .then(response => response.json())
            .then(data => {
                setWeatherInfo({
                    country: data.sys.country,
                    city: data.name,
                    temp: data.main.temp,
                    pressure: data.main.pressure,
                    sunset: new Date(data.sys.sunset * 1000)
                });
                setMessage('');
            })
            .catch(error => {
                console.log(error)
                setWeatherInfo({})
                setMessage('Enter correct city name')
            })
    }
    return (
        <div>
            <Form getWeather={getWeather}/>
            <Weather weather={weatherInfo} message={message}/>
        </div>
    )
}
export default Data;