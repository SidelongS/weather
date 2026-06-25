import {useState} from "react";
import type {FormEvent} from "react";
import {useAppDispatch} from "../app/hooks";
import {fetchWeather} from "../features/weather/weatherSlice";

const Form = () => {
    const [city, setCity] = useState<string>('');
    const dispatch = useAppDispatch();

    const handleClickSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch(fetchWeather(city));
        setCity('');
    }

    return (
        <form onSubmit={handleClickSubmit}>
            <input type={'text'} value={city} onChange={e => setCity(e.target.value)}/>
            <button type={'submit'}>Get Weather</button>
        </form>
    )
}

export default Form;