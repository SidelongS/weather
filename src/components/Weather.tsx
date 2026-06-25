import {useAppSelector} from "../app/hooks";

const Weather = () => {
    const {data, message} = useAppSelector(state => state.weatherInfo);

    if (message) {
        return (
            <div className={'infoWeath'}>
                {message}
            </div>
        )
    }

    return (
        <div className={'infoWeath'}>
            <p>Location: {data?.country}, {data?.city}</p>
            <p>Temp: {data?.temp}</p>
            <p>Pressure: {data?.pressure}</p>
            <p>Sunset: {data?.sunset?.toLocaleTimeString()}</p>
        </div>
    )
}

export default Weather;