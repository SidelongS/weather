export interface WeatherInfo {
    country: string;
    city: string;
    temp: number;
    pressure: number;
    sunset: Date;
}

export interface WeatherApiResponse {
    sys: {
        country: string;
        sunset: number;
    };
    name: string;
    main: {
        temp: number;
        pressure: number;
    };
}

export type WeatherStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface WeatherState {
    data: WeatherInfo | null;
    status: WeatherStatus;
    message: string;
}