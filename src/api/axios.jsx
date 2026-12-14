import axios from 'axios'
const instant = axios.create({
    baseURL: 'https://api.open-meteo.com/v1/forecast',
    params: {
        
        current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m',
        hourly: 'temperature_2m,relative_humidity_2m,precipitation_probability,weather_code',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max',
        timezone: 'auto'
    }
})

export default instant;