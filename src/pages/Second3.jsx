const Second3 = ({ weather }) => {

    const probability = weather?.hourly?.precipitation_probability;

    const conditions = [
        {
            title: 'Real Feel',
            value: weather?.current?.apparent_temperature,
            unit: '°C'
        },
        {
            title: 'Wind',
            value: weather?.current?.wind_speed_10m,
            unit: 'km/h'
        },
        {
            title: 'Chance of Rain',
            value: probability?.[0],
            unit: '%'
        },
        {
            title: 'UV Index',
            value: weather?.daily?.uv_index_max?.[0],
            unit: ''
        }
    ]

    return (
        <div className='min-h-64 lg:h-[35%] p-3 bg-[#202C3C] w-full rounded-2xl'>

            <h1 className='text-lg sm:text-xl font-semibold'>
                Air Condition
            </h1>

            <div className='min-h-52 lg:h-[85%] w-full p-2 grid grid-cols-2 grid-rows-2 gap-4'>

                {conditions.map((item) => (

                    <div
                        key={item.title}
                        className='flex items-center justify-center flex-col text-center gap-2'
                    >

                        <h2 className='text-sm sm:text-lg font-semibold text-gray-300'>
                            {item.title}
                        </h2>

                        <h3 className='text-xl sm:text-2xl font-semibold'>
                            {item.value ?? '--'} {item.unit}
                        </h3>

                    </div>

                ))}

            </div>
        </div>
    )
}

export default Second3