
import { RiArrowLeftLine, RiSearch2Line } from '@remixicon/react'
import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import getWeather from './../api/Weather'

const Search = ({ setWeather }) => {
    const navigate = useNavigate()
    const [city, setCity] = useState('')

    const SubmitHandler = async (e) => {
        e.preventDefault()

        if (!city.trim()) return

        const res = await axios.get(
            'https://geocoding-api.open-meteo.com/v1/search',
            {
                params: {
                    name: city,
                    count: 1
                }
            }
        )

        const location = res.data.results?.[0]

        if (!location) {
            alert('City not found!')
            return
        }

        const weather = await getWeather(
            location.latitude,
            location.longitude
        )

        setWeather(weather.data)
        localStorage.setItem('Location', JSON.stringify(location))
        navigate('/')
    }

    return (
        <div className="bg-[#0B111D] min-h-screen w-full px-4 sm:px-6 lg:px-10 py-6 sm:py-8">

            <div className="max-w-3xl mx-auto">

                <div className="border border-white/40 flex items-center w-full h-12 sm:h-14 rounded-full text-white px-3 sm:px-5">

                    <Link
                        to="/"
                        className="flex items-center justify-center h-full pr-3 sm:pr-5 border-r border-white/30 shrink-0"
                    >
                        <RiArrowLeftLine className="text-xl sm:text-2xl" />
                    </Link>

                    <form
                        onSubmit={SubmitHandler}
                        className="flex items-center flex-1 min-w-0 h-full"
                    >

                        <input
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="Search city..."
                            className="h-full flex-1 min-w-0 px-3 sm:px-5 bg-transparent outline-none border-none text-sm sm:text-base text-white placeholder:text-gray-400"
                            type="text"
                        />

                        <button
                            type="submit"
                            className="h-full pl-3 sm:pl-5 border-l border-white/30 flex items-center justify-center shrink-0"
                        >
                            <RiSearch2Line className="text-xl sm:text-2xl" />
                        </button>

                    </form>

                </div>

            </div>
        </div>
    )
}

export default Search
