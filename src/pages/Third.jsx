const Third = ({ weather }) => {
  const forecast = [
    { Day: 'Today', index: 0 },
    { Day: 'Tuesday', index: 1 },
    { Day: 'Wednesday', index: 2 },
    { Day: 'Thursday', index: 3 },
    { Day: 'Friday', index: 4 },
    { Day: 'Saturday', index: 5 },
    { Day: 'Sunday', index: 6 },
  ]

  return (
    <div className="w-full lg:w-82 h-auto lg:h-full bg-[#202C3C] p-3 rounded-2xl flex flex-col">

      <h2 className="shrink-0">7-DAY FORECAST</h2>

      <div className="flex flex-col w-full mt-3 lg:flex-1 lg:min-h-0 lg:pt-10">

        {forecast.map((item, index) => (
          <div
            key={item.Day}
            className={`w-full min-h-16 lg:min-h-0 lg:flex-1 flex items-center justify-between p-2 gap-1
              ${index !== forecast.length - 1 ? 'border-b border-white/20' : ''}
            `}
          >
            <h2 className="text-base sm:text-xl font-semibold">
              {item.Day}
            </h2>

            <h3 className="text-sm sm:text-xl font-semibold whitespace-nowrap">
              {weather?.daily?.temperature_2m_max?.[item.index]}/
              {weather?.daily?.temperature_2m_min?.[item.index]}
              <span className="text-sm">°C</span>
            </h3>
          </div>
        ))}

      </div>
    </div>
  )
}

export default Third