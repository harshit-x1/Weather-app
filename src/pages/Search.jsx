import { RiArrowLeftLine, RiSearch2Line } from '@remixicon/react'
import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import getWeather from './../api/Weather';

const Search = ({ setWeather }) => {
  const nevigate = useNavigate()
  const [city, setCity] = useState('')
  const SubmitHandler = async (e) => {
    e.preventDefault();

    const res = await axios.get(
      'https://geocoding-api.open-meteo.com/v1/search',
      {
        params: {
          name: city,
          count: 1
        }
      }
    )
    const location = res.data.results[0]

    const latitude = location?.latitude
    const longitude = location?.longitude

    const weather = await getWeather(latitude, longitude)
    setWeather(weather.data)
    localStorage.setItem('Location', JSON.stringify(location))
    console.log(weather)
    nevigate('/')

  }
  return (
    <div className='bg-[#0B111D] h-screen w-screen py-8 px-8'>
      <div className='border flex text-white px-4 items-center w-full h-10 rounded-3xl border-white  '>
        <Link to='/' className=' flex w-[4%] items-center border-r h-full'>
          <RiArrowLeftLine />
        </Link>
        <form onSubmit={SubmitHandler}
          className='h-full w-[96%] flex justify-center items-center'>
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className='h-full w-[96%] px-4 border-none outline-none'
            type="text" />
          <button type='submit'
            className='h-full w-[4%]  border-l flex justify-center items-center '>
            <RiSearch2Line />
          </button>
        </form>

      </div>
    </div>
  )
}

export default Search