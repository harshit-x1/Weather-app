import instant from './axios'

const getWeather = (latitude, longitude) => {
    return instant.get('', {
        params: {
            latitude: latitude,
            longitude: longitude
        }
    }
    )
}

export default getWeather;