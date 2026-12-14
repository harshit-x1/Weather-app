import { useEffect, useState } from 'react'
import getWeather from './api/Weather'
import Nav from './components/Nav'
import Second from './pages/Second'
import Third from './pages/Third'


const App = ({ Weather }) => {

    return (
        <div className="bg-[#0B111D] min-h-screen w-full p-3 md:p-5 pb-20 lg:pb-5 text-white flex flex-col lg:flex-row gap-4">

            <div className="w-full lg:w-20 lg:shrink-0">
                <Nav weather={Weather} />
            </div>

            <div className="w-full lg:flex-1 min-w-0">
                <Second weather={Weather} />
            </div>

            <div className="w-full lg:w-[26%]">
                <Third weather={Weather} />
            </div>

        </div>
    )
}

export default App