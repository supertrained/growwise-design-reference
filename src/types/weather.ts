
export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface CurrentWeather {
  temp: number;
  feels_like: number;
  humidity: number;
  pressure: number;
  uvi: number;
  wind_speed: number;
  wind_deg: number;
  weather: WeatherCondition[];
  dt: number;
  precipitation_mm?: number;
}

export interface DailyForecast {
  dt: number;
  temp: {
    min: number;
    max: number;
    day: number;
  };
  humidity: number;
  wind_speed: number;
  weather: WeatherCondition[];
  pop: number; // Probability of precipitation
  uvi: number;
  precipitation_mm?: number;
}

export interface HourlyForecast {
  dt: number;
  temp: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  weather: WeatherCondition[];
  pop: number; // Probability of precipitation
  uvi: number;
  precipitation_mm?: number;
}

export interface WeatherData {
  current: CurrentWeather;
  daily: DailyForecast[];
  hourly?: HourlyForecast[];
  timezone: string;
  lat: number;
  lon: number;
}

export interface LocationCoordinates {
  lat: number;
  lng: number;
}
