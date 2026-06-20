import {useSelector} from "react-redux";

const Weather = () => {
    const {weatherInfo, message} = useSelector(state => state);

    if (message) {
        return (
            <div className={'infoWeath'}>
                {message}
            </div>
        )
    }

    return (
        <div className={'infoWeath'}>
            <p>Location: {weatherInfo.country}, {weatherInfo.city}</p>
            <p>Temp: {weatherInfo.temp}</p>
            <p>Pressure: {weatherInfo.pressure}</p>
            <p>Sunset: {weatherInfo.sunset?.toLocaleTimeString()}</p>
        </div>
    )
}

export default Weather;