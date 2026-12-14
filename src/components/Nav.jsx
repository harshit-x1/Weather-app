import {
    RiDrizzleLine,
    RiSearchLine,
    RiSnowyLine,
    RiSunLine,
    RiSunCloudyLine,
    RiThunderstormsLine
} from '@remixicon/react'
import { Link } from 'react-router-dom'

const Nav = ({ weather }) => {

    const code = weather?.current?.weather_code

    const type = () => {
        if (code === 0) return <RiSunLine />
        if ([1, 2, 3, 45, 48].includes(code)) return <RiSunCloudyLine />
        if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return <RiDrizzleLine />
        if ([71, 73, 75].includes(code)) return <RiSnowyLine />
        if ([95, 96, 99].includes(code)) return <RiThunderstormsLine />
        return <RiSunLine />
    }

    return (
        <nav className="
            fixed bottom-4 left-1/2 -translate-x-1/2 z-50
            w-[85%] max-w-sm h-16
            bg-[#202C3C]
            flex items-center justify-around
            rounded-2xl

            lg:sticky lg:top-5
            lg:left-auto lg:translate-x-0
            lg:w-20 lg:max-w-none
            lg:h-[calc(100vh-40px)]
            lg:shrink-0
            lg:flex-col lg:justify-start
            lg:rounded-2xl lg:py-10
        ">

            <div className="
                flex items-center justify-around w-full
                lg:flex-col lg:gap-12
            ">

                <Link 
                 className="text-2xl text-yellow-400">
                    {type()}
                </Link>

                <Link to='/search'
                 className="text-2xl text-gray-300 hover:text-white">
                    <RiSearchLine />
                </Link>
            </div>

        </nav>
    )
}

export default Nav