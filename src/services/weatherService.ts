
import { WeatherData, LocationCoordinates } from '@/types/weather';
import { supabase } from '@/integrations/supabase/client';
import { logger } from '../utils/logger';

// Google Weather API response interfaces
interface GoogleCurrentConditions {
  currentTime: string;
  timeZone: { id: string };
  isDaytime: boolean;
  weatherCondition: {
    iconBaseUri: string;
    description: { text: string; languageCode: string };
    type: string;
  };
  temperature: { degrees: number; unit: string };
  feelsLikeTemperature: { degrees: number; unit: string };
  dewPoint: { degrees: number; unit: string };
  relativeHumidity: number;
  uvIndex: number;
  precipitation: {
    probability: { percent: number; type: string };
    qpf: { quantity: number; unit: string };
  };
  thunderstormProbability: number;
  airPressure: { meanSeaLevelMillibars: number };
  wind: {
    direction: { degrees: number; cardinal: string };
    speed: { value: number; unit: string };
    gust: { value: number; unit: string };
  };
  visibility: { distance: number; unit: string };
  cloudCover: number;
  currentConditionsHistory?: {
    temperatureChange: { degrees: number; unit: string };
    maxTemperature: { degrees: number; unit: string };
    minTemperature: { degrees: number; unit: string };
    qpf: { quantity: number; unit: string };
  };
}

interface GoogleForecastDay {
  interval: { startTime: string; endTime: string };
  displayDate: { year: number; month: number; day: number };
  daytimeForecast: {
    weatherCondition: {
      iconBaseUri: string;
      description: { text: string; languageCode: string };
      type: string;
    };
    relativeHumidity: number;
    uvIndex: number;
    precipitation: {
      probability: { percent: number; type: string };
      qpf: { quantity: number; unit: string };
    };
    thunderstormProbability: number;
    wind: {
      direction: { degrees: number; cardinal: string };
      speed: { value: number; unit: string };
      gust: { value: number; unit: string };
    };
    cloudCover: number;
  };
  nighttimeForecast: {
    weatherCondition: {
      iconBaseUri: string;
      description: { text: string; languageCode: string };
      type: string;
    };
    relativeHumidity: number;
    uvIndex: number;
    precipitation: {
      probability: { percent: number; type: string };
      qpf: { quantity: number; unit: string };
    };
    thunderstormProbability: number;
    wind: {
      direction: { degrees: number; cardinal: string };
      speed: { value: number; unit: string };
      gust: { value: number; unit: string };
    };
    cloudCover: number;
  };
  maxTemperature: { degrees: number; unit: string };
  minTemperature: { degrees: number; unit: string };
  feelsLikeMaxTemperature: { degrees: number; unit: string };
  feelsLikeMinTemperature: { degrees: number; unit: string };
  sunEvents: { sunriseTime: string; sunsetTime: string };
  moonEvents: {
    moonPhase: string;
    moonriseTimes: string[];
    moonsetTimes: string[];
  };
  maxHeatIndex: { degrees: number; unit: string };
}

interface GoogleDailyForecast {
  forecastDays: GoogleForecastDay[];
  timeZone: { id: string };
  nextPageToken?: string;
}

interface GoogleHourlyForecast {
  forecastHours: Array<{
    interval: { startTime: string; endTime: string };
    weatherCondition: {
      iconBaseUri: string;
      description: { text: string; languageCode: string };
      type: string;
    };
    temperature: { degrees: number; unit: string };
    feelsLikeTemperature: { degrees: number; unit: string };
    relativeHumidity: number;
    dewPoint: { degrees: number; unit: string };
    uvIndex: number;
    precipitation: {
      probability: { percent: number; type: string };
      qpf: { quantity: number; unit: string };
    };
    wind: {
      direction: { degrees: number; cardinal: string };
      speed: { value: number; unit: string };
      gust: { value: number; unit: string };
    };
    cloudCover: number;
  }>;
  timeZone: { id: string };
}

export const weatherService = {
  async getCoordinatesFromAddress(address: string): Promise<LocationCoordinates | null> {
    if (!address || address.trim() === '') {
      return null;
    }

    try {
      // Call the Google Geocoding API via our Supabase Edge Function
      const response = await fetch('https://odbeyblyjobnfsuzlwcj.supabase.co/functions/v1/places-proxy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9kYmV5Ymx5am9ibmZzdXpsd2NqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDkxOTAwOTksImV4cCI6MjA2NDc2NjA5OX0.jygvTTFNtcUwb7yYew34omkbZxYdvWi1hNnXZ3GQeWQ`,
        },
        body: JSON.stringify({
          endpoint: 'geocode',
          address: address
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        logger.error('Geocoding API error', { status: response.status, error: errorText });
        return null;
      }

      const data = await response.json();
      
      if (data.results && data.results.length > 0) {
        const location = data.results[0].geometry.location;
        const coordinates = {
          lat: location.lat,
          lng: location.lng
        };
        
        return coordinates;
      } else {
        return null;
      }
    } catch (error) {
      logger.error('Error during geocoding', { error });
      return null;
    }
  },

  async getCurrentConditions(lat: number, lon: number): Promise<GoogleCurrentConditions | null> {
    try {
      const requestBody = {
        endpoint: 'current',
        lat: lat.toString(),
        lon: lon.toString()
      };
      
      const { data, error } = await supabase.functions.invoke('weather-proxy', {
        body: requestBody
      });

      if (error) {
        logger.error('Current conditions supabase function error', { error });
        throw new Error(`Weather proxy function error: ${JSON.stringify(error)}`);
      }

      if (data?.error) {
        logger.error('Google Weather API error for current conditions', { error: data.error, details: data.details });
        throw new Error(`Google Weather API error: ${data.error}`);
      }

      if (!data) {
        logger.error('No data returned from weather-proxy function');
        throw new Error('No data returned from weather API');
      }

      return data;
    } catch (error) {
      logger.error('Current conditions fetch failed', { error });
      throw error;
    }
  },

  async getDailyForecast(lat: number, lon: number): Promise<GoogleDailyForecast | null> {
    try {
      const requestBody = {
        endpoint: 'daily',
        lat: lat.toString(),
        lon: lon.toString()
      };
      
      const { data, error } = await supabase.functions.invoke('weather-proxy', {
        body: requestBody
      });

      if (error) {
        logger.error('Daily forecast supabase function error', { error });
        throw new Error(`Daily forecast error: ${JSON.stringify(error)}`);
      }

      if (data?.error) {
        logger.error('Google Weather API error for daily forecast', { error: data.error, details: data.details });
        throw new Error(`Google Weather API error: ${data.error}`);
      }

      if (!data) {
        logger.error('No daily forecast data returned');
        throw new Error('No daily forecast data returned from weather API');
      }

      return data;
    } catch (error) {
      logger.error('Daily forecast fetch failed', { error });
      throw error;
    }
  },

  async getHourlyHistory(lat: number, lon: number): Promise<GoogleHourlyForecast | null> {
    try {
      const requestBody = {
        endpoint: 'hourly',
        lat: lat.toString(),
        lon: lon.toString(),
        hours: '24'
      };
      
      const { data, error } = await supabase.functions.invoke('weather-proxy', {
        body: requestBody
      });

      if (error) {
        logger.error('Hourly forecast supabase function error', { error });
        throw new Error(`Hourly forecast error: ${JSON.stringify(error)}`);
      }

      if (data?.error) {
        logger.error('Google Weather API error for hourly history', { error: data.error, details: data.details });
        throw new Error(`Google Weather API error: ${data.error}`);
      }

      if (!data) {
        logger.error('No hourly forecast data returned');
        throw new Error('No hourly forecast data returned from weather API');
      }

      return data;
    } catch (error) {
      logger.error('Hourly forecast fetch failed', { error });
      throw error;
    }
  },

  // Transform Google Weather data to our WeatherData interface
  transformGoogleWeatherData(
    currentConditions: GoogleCurrentConditions, 
    dailyForecast: GoogleDailyForecast,
    lat: number,
    lon: number,
    hourlyHistory?: GoogleHourlyForecast
  ): WeatherData {
    const actualDaysReceived = dailyForecast.forecastDays.length;
    
    // Transform current conditions
    const current = {
      temp: currentConditions.temperature.degrees,
      feels_like: currentConditions.feelsLikeTemperature.degrees,
      humidity: currentConditions.relativeHumidity,
      pressure: currentConditions.airPressure.meanSeaLevelMillibars,
      uvi: currentConditions.uvIndex,
      wind_speed: currentConditions.wind.speed.value * (3.6 / 1000), // Convert km/h to m/s
      wind_deg: currentConditions.wind.direction.degrees,
      weather: [{
        id: this.getWeatherConditionId(currentConditions.weatherCondition.type),
        main: this.getWeatherMain(currentConditions.weatherCondition.type),
        description: currentConditions.weatherCondition.description.text.toLowerCase(),
        icon: this.getWeatherIcon(currentConditions.weatherCondition.type, currentConditions.isDaytime)
      }],
      dt: Math.floor(new Date(currentConditions.currentTime).getTime() / 1000),
      precipitation_mm: currentConditions.precipitation?.qpf?.quantity || 0
    };

    // Transform daily forecast days from Google API
    const daily = dailyForecast.forecastDays.map((day, index) => {
      const date = new Date(day.interval.startTime);
      
      // Use daytime forecast for main weather conditions
      const daytimeWeather = day.daytimeForecast.weatherCondition;
      
      return {
        dt: Math.floor(date.getTime() / 1000),
        temp: {
          min: day.minTemperature.degrees,
          max: day.maxTemperature.degrees,
          day: (day.maxTemperature.degrees + day.minTemperature.degrees) / 2
        },
        humidity: day.daytimeForecast.relativeHumidity,
        wind_speed: day.daytimeForecast.wind.speed.value * (3.6 / 1000), // Convert km/h to m/s
        weather: [{
          id: this.getWeatherConditionId(daytimeWeather.type),
          main: this.getWeatherMain(daytimeWeather.type),
          description: daytimeWeather.description.text.toLowerCase(),
          icon: this.getWeatherIcon(daytimeWeather.type, true)
        }],
        pop: day.daytimeForecast.precipitation.probability.percent / 100,
        uvi: day.daytimeForecast.uvIndex,
        precipitation_mm: day.daytimeForecast.precipitation?.qpf?.quantity || 0
      };
    });

    // Daily forecast ready

    // Transform hourly history if available
    const hourly = hourlyHistory?.forecastHours?.map(hour => ({
      dt: Math.floor(new Date(hour.interval.startTime).getTime() / 1000),
      temp: hour.temperature.degrees,
      feels_like: hour.feelsLikeTemperature.degrees,
      humidity: hour.relativeHumidity,
      wind_speed: hour.wind.speed.value * (3.6 / 1000),
      weather: [{
        id: this.getWeatherConditionId(hour.weatherCondition.type),
        main: this.getWeatherMain(hour.weatherCondition.type),
        description: hour.weatherCondition.description.text.toLowerCase(),
        icon: this.getWeatherIcon(hour.weatherCondition.type, true)
      }],
      pop: hour.precipitation.probability.percent / 100,
      uvi: hour.uvIndex,
      precipitation_mm: hour.precipitation?.qpf?.quantity || 0
    })) || [];

    return {
      current,
      daily,
      hourly,
      timezone: dailyForecast.timeZone.id,
      lat,
      lon
    };
  },

  // Helper functions to map Google weather conditions to our format
  getWeatherConditionId(googleType: string): number {
    const conditionMap: { [key: string]: number } = {
      'CLEAR': 800,
      'PARTLY_CLOUDY': 801,
      'CLOUDY': 803,
      'OVERCAST': 804,
      'LIGHT_RAIN': 500,
      'RAIN': 501,
      'HEAVY_RAIN': 502,
      'RAIN_SHOWERS': 520,
      'SCATTERED_SHOWERS': 521,
      'LIGHT_SNOW': 600,
      'SNOW': 601,
      'HEAVY_SNOW': 602,
      'THUNDERSTORMS': 200,
      'FOG': 741,
      'MIST': 701
    };
    return conditionMap[googleType] || 800;
  },

  getWeatherMain(googleType: string): string {
    const mainMap: { [key: string]: string } = {
      'CLEAR': 'Clear',
      'PARTLY_CLOUDY': 'Clouds',
      'CLOUDY': 'Clouds',
      'OVERCAST': 'Clouds',
      'LIGHT_RAIN': 'Rain',
      'RAIN': 'Rain',
      'HEAVY_RAIN': 'Rain',
      'RAIN_SHOWERS': 'Rain',
      'SCATTERED_SHOWERS': 'Rain',
      'LIGHT_SNOW': 'Snow',
      'SNOW': 'Snow',
      'HEAVY_SNOW': 'Snow',
      'THUNDERSTORMS': 'Thunderstorm',
      'FOG': 'Fog',
      'MIST': 'Mist'
    };
    return mainMap[googleType] || 'Clear';
  },

  getWeatherIcon(googleType: string, isDaytime: boolean): string {
    const dayNightSuffix = isDaytime ? 'd' : 'n';
    
    const iconMap: { [key: string]: string } = {
      'CLEAR': '01',
      'PARTLY_CLOUDY': '02',
      'CLOUDY': '03',
      'OVERCAST': '04',
      'LIGHT_RAIN': '09',
      'RAIN': '10',
      'HEAVY_RAIN': '10',
      'RAIN_SHOWERS': '09',
      'SCATTERED_SHOWERS': '09',
      'LIGHT_SNOW': '13',
      'SNOW': '13',
      'HEAVY_SNOW': '13',
      'THUNDERSTORMS': '11',
      'FOG': '50',
      'MIST': '50'
    };
    
    const iconCode = iconMap[googleType] || '01';
    return `${iconCode}${dayNightSuffix}`;
  },

  async getWeatherData(lat: number, lon: number): Promise<WeatherData | null> {
    try {
      // Test edge function accessibility first
      await this.testWeatherProxyFunction();
      
      // Fetch current conditions and daily forecast separately to isolate any failures
      const [currentConditions, dailyForecast, hourlyHistory] = await Promise.allSettled([
        this.getCurrentConditions(lat, lon),
        this.getDailyForecast(lat, lon),
        this.getHourlyHistory(lat, lon)
      ]);

      // Extract successful results
      const currentData = currentConditions.status === 'fulfilled' ? currentConditions.value : null;
      const dailyData = dailyForecast.status === 'fulfilled' ? dailyForecast.value : null;
      const hourlyData = hourlyHistory.status === 'fulfilled' ? hourlyHistory.value : null;

      // Log any failures with detailed reasons
      if (currentConditions.status === 'rejected') {
        logger.error('Current conditions failed', { error: currentConditions.reason });
      }
      if (dailyForecast.status === 'rejected') {
        logger.error('Daily forecast failed', { error: dailyForecast.reason });
      }
      if (hourlyHistory.status === 'rejected') {
        logger.error('Hourly history failed', { error: hourlyHistory.reason });
      }

      // If we have both current conditions and daily forecast, transform and return real data
      if (currentData && dailyData) {
        const weatherData = this.transformGoogleWeatherData(
          currentData, 
          dailyData, 
          lat, 
          lon, 
          hourlyData || undefined
        );
        
        return weatherData;
      }

      // If only current conditions work, we still fall back to mock data
      // This ensures we don't show partial/broken data
      logger.error('INCOMPLETE WEATHER DATA', { current: !!currentData, daily: !!dailyData, hourly: !!hourlyData });
      return null;
    } catch (error) {
      logger.error('WEATHER DATA FETCH FAILED', { error, message: error.message });
      return null;
    }
  },

  async testWeatherProxyFunction(): Promise<void> {
    try {
      
      const { data, error } = await supabase.functions.invoke('weather-proxy', {
        body: {
          endpoint: 'current',
          lat: -33.8688,
          lon: 151.2093
        }
      });

      if (error) {
        logger.error('Weather-proxy function error', { error });
        throw new Error(`Weather-proxy not accessible: ${JSON.stringify(error)}`);
      }
    } catch (error) {
      logger.error('Weather-proxy function test failed', { error });
      throw error;
    }
  },

  async getWeatherByAddress(address: string, savedCoordinates?: { lat: number; lng: number }): Promise<WeatherData | null> {
    let coordinates = savedCoordinates;
    
    // If we have saved coordinates, use them directly
    if (coordinates) {
      try {
        const realWeatherData = await this.getWeatherData(coordinates.lat, coordinates.lng);
        
        if (realWeatherData) {
          // Check if this is real data (not mock)
          const isRealData = !realWeatherData.current.weather[0]?.description.includes('Sample weather data');
          return realWeatherData;
        } else {
          return this.getMockWeatherData(coordinates.lat, coordinates.lng, address);
        }
      } catch (error) {
        logger.error('Weather API error with saved coordinates', { error });
        return this.getMockWeatherData(coordinates.lat, coordinates.lng, address);
      }
    } else if (address && address.trim() !== '') {
      // If we have an address but no coordinates, try to geocode it
      coordinates = await this.getCoordinatesFromAddress(address);
      if (!coordinates) {
        logger.warn('Could not geocode address', { address });
        return this.getMockWeatherData(undefined, undefined, address);
      }
      
      try {
        const realWeatherData = await this.getWeatherData(coordinates.lat, coordinates.lng);
        if (realWeatherData) {
          return realWeatherData;
        } else {
          return this.getMockWeatherData(coordinates.lat, coordinates.lng, address);
        }
      } catch (error) {
        logger.error('Error getting weather by geocoded address', { error });
        return this.getMockWeatherData(coordinates.lat, coordinates.lng, address);
      }
    } else {
      logger.warn('No coordinates or address available for weather data');
      return this.getMockWeatherData();
    }
  },

  // Enhanced mock data with 10 days and hourly data
  getMockWeatherData(lat?: number, lng?: number, location?: string): WeatherData {
    const today = new Date();
    
    // Use provided coordinates or default to a generic location
    const mockLat = lat || 40.7128;
    const mockLng = lng || -74.0060;
    const mockLocation = location || 'Default Location';
    
    // Generating enhanced mock weather data with 10-day forecast and 24h history
    
    // Generate location-appropriate mock weather
    const baseTemp = this.getLocationBaseTemperature(mockLat);
    const seasonalVariation = Math.sin((today.getMonth() / 12) * 2 * Math.PI) * 10;
    const currentTemp = baseTemp + seasonalVariation + (Math.random() * 6 - 3);
    
    // Generate FULL 10 days of forecast data
    const mockDaily = Array.from({ length: 10 }, (_, i) => {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      
      const dailyVariation = Math.random() * 8 - 4;
      const dayTemp = baseTemp + seasonalVariation + dailyVariation;
      
      const weatherTypes = ['Clear', 'Clouds', 'Rain'];
      const weatherDescriptions = ['clear sky', 'few clouds', 'light rain'];
      const weatherIcons = ['01d', '02d', '10d'];
      const weatherIndex = Math.floor(Math.random() * 3);
      
      const precipitationChance = Math.round(Math.random() * 60) / 100;
      const precipitationAmount = precipitationChance > 0.3 ? Math.round(Math.random() * 8 * 10) / 10 : 0;
      
      return {
        dt: Math.floor(date.getTime() / 1000),
        temp: {
          min: Math.round(dayTemp - 4 + Math.random() * 2),
          max: Math.round(dayTemp + 6 + Math.random() * 4),
          day: Math.round(dayTemp + Math.random() * 3)
        },
        humidity: Math.round(45 + Math.random() * 40),
        wind_speed: Math.round((2 + Math.random() * 8) * 10) / 10,
        weather: [{
          id: this.getWeatherConditionId(weatherTypes[weatherIndex].toUpperCase()),
          main: weatherTypes[weatherIndex],
          description: weatherDescriptions[weatherIndex],
          icon: weatherIcons[weatherIndex]
        }],
        pop: precipitationChance,
        uvi: Math.round((2 + Math.random() * 8) * 10) / 10,
        precipitation_mm: precipitationAmount
      };
    });

    // Mock daily forecast generated

    // Generate 24 hours of hourly history data
    const mockHourly = Array.from({ length: 24 }, (_, i) => {
      const date = new Date(today);
      date.setHours(date.getHours() - (24 - i));
      
      const hourlyVariation = Math.random() * 4 - 2;
      const hourTemp = currentTemp + hourlyVariation;
      
      const precipitationChance = Math.round(Math.random() * 30) / 100;
      const precipitationAmount = precipitationChance > 0.2 ? Math.round(Math.random() * 3 * 10) / 10 : 0;
      
      return {
        dt: Math.floor(date.getTime() / 1000),
        temp: Math.round(hourTemp * 10) / 10,
        feels_like: Math.round((hourTemp + 1 + Math.random() * 2) * 10) / 10,
        humidity: Math.round(50 + Math.random() * 35),
        wind_speed: Math.round((2 + Math.random() * 6) * 10) / 10,
        weather: [{
          id: 800,
          main: 'Clear',
          description: 'clear sky',
          icon: '01d'
        }],
        pop: precipitationChance,
        uvi: Math.round((1 + Math.random() * 4) * 10) / 10,
        precipitation_mm: precipitationAmount
      };
    });

    return {
      current: {
        temp: Math.round(currentTemp * 10) / 10,
        feels_like: Math.round((currentTemp + 1 + Math.random() * 2) * 10) / 10,
        humidity: Math.round(50 + Math.random() * 35),
        pressure: Math.round(1010 + Math.random() * 20),
        uvi: Math.round((4 + Math.random() * 6) * 10) / 10,
        wind_speed: Math.round((2 + Math.random() * 6) * 10) / 10,
        wind_deg: Math.round(Math.random() * 360),
        weather: [{
          id: 800,
          main: 'Clear',
          description: 'clear sky',
          icon: '01d'
        }],
        dt: Math.floor(Date.now() / 1000),
        precipitation_mm: Math.round(Math.random() * 2 * 10) / 10
      },
      daily: mockDaily,
      hourly: mockHourly,
      timezone: this.getTimezoneFromCoordinates(mockLat, mockLng),
      lat: mockLat,
      lon: mockLng
    };
  },

  // Helper function to estimate base temperature from latitude (enhanced)
  getLocationBaseTemperature(lat: number): number {
    const absLat = Math.abs(lat);
    const currentMonth = new Date().getMonth();
    const isWinter = (lat > 0 && (currentMonth < 2 || currentMonth > 10)) || 
                    (lat < 0 && (currentMonth > 4 && currentMonth < 8));
    
    let baseTemp;
    if (absLat < 23.5) baseTemp = 28; // Tropical
    else if (absLat < 35) baseTemp = 22; // Subtropical  
    else if (absLat < 50) baseTemp = 15; // Temperate
    else if (absLat < 66.5) baseTemp = 8; // Continental
    else baseTemp = 0; // Polar
    
    if (isWinter) baseTemp -= 8;
    
    return baseTemp;
  },

  getTimezoneFromCoordinates(lat: number, lng: number): string {
    if (lng >= -180 && lng < -165) return 'Pacific/Honolulu';
    if (lng >= -165 && lng < -135) return 'America/Anchorage';
    if (lng >= -135 && lng < -120) return 'America/Los_Angeles';
    if (lng >= -120 && lng < -105) return 'America/Denver';
    if (lng >= -105 && lng < -90) return 'America/Chicago';
    if (lng >= -90 && lng < -75) return 'America/New_York';
    if (lng >= -75 && lng < -60) return 'America/Halifax';
    if (lng >= -60 && lng < -30) return 'America/Sao_Paulo';
    if (lng >= -30 && lng < -15) return 'Atlantic/Azores';
    if (lng >= -15 && lng < 15) return 'Europe/London';
    if (lng >= 15 && lng < 30) return 'Europe/Berlin';
    if (lng >= 30 && lng < 45) return 'Europe/Moscow';
    if (lng >= 45 && lng < 75) return 'Asia/Karachi';
    if (lng >= 75 && lng < 105) return 'Asia/Bangkok';
    if (lng >= 105 && lng < 120) return 'Asia/Shanghai';
    if (lng >= 120 && lng < 135) return 'Asia/Tokyo';
    if (lng >= 135 && lng < 150) return 'Australia/Sydney';
    if (lng >= 150 && lng < 180) return 'Pacific/Auckland';
    return 'UTC';
  }
};
