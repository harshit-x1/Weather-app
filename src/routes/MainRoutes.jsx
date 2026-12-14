import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Search from '../pages/Search'
import App from './../App'
import getWeather from '../api/Weather'

const MainRoutes = () => {

    const [Weather, setWeather] = useState(null)

    useEffect(() => {
        const location = JSON.parse(localStorage.getItem('Location'))

        const latitude = location?.latitude ?? 25.2137
        const longitude = location?.longitude ?? 84.9870

        getWeather(latitude, longitude)
            .then(res => setWeather(res.data))
            .catch(err => console.log(err))
    }, [])
    

    return (
        <Routes>
            <Route path="/" element={<App Weather={Weather}  />} />
            <Route path="/search" element={<Search setWeather={setWeather} />} />
        </Routes>
    )
}

export default MainRoutes