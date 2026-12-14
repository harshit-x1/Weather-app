const Second2 = ({ weather }) => {

  const forecast = [
    { time: '6AM', index: 6 },
    { time: '9AM', index: 9 },
    { time: '12PM', index: 12 },
    { time: '3PM', index: 15 },
    { time: '6PM', index: 18 },
    { time: '9PM', index: 21 },
  ]

  return (
    <div className="min-h-40 lg:h-[35%] bg-[#202C3C] p-2 rounded-2xl w-full">

      <h2 className="font-semibold">TODAY FORECAST</h2>

      <div className="h-auto min-h-40 lg:min-h-0 lg:h-[85%] p-1 grid grid-cols-3 grid-rows-2 lg:flex lg:items-center lg:gap-4 w-full">

        {forecast.map((item, index) => (

          <div
            key={item.time}
            className={`
              min-w-0 min-h-16 flex flex-col items-center justify-center gap-2
              lg:flex-1 lg:h-[50%]

              ${index < 3 ? 'border-b border-white/30 lg:border-b-0' : ''}
              ${index % 3 !== 2 ? 'border-r border-white/30' : ''}
              ${index !== 5 ? 'lg:border-r lg:border-white' : 'lg:border-r-0'}
            `}
          >

            <h2 className="text-base sm:text-xl font-semibold">
              {item.time}
            </h2>

            <h3 className="text-sm sm:text-xl font-semibold whitespace-nowrap">
              {weather?.hourly?.temperature_2m?.[item.index]}
              <span className="text-sm">°C</span>
            </h3>

          </div>

        ))}

      </div>
    </div>
  )
}

export default Second2