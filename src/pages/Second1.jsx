const Second1 = ({ weather }) => {

    const probability = weather?.hourly?.precipitation_probability;
    const location = JSON.parse(localStorage.getItem('Location'))


    if (!weather?.current) {
        return (
            <p className="min-h-40 w-full flex justify-center items-center">
                Loading...
            </p>
        );
    }

    const hour = Number(weather.current.time.slice(11, 13));

    let timeIcon;
    if (hour >= 5 && hour < 11) {
        timeIcon = `${import.meta.env.BASE_URL}sunsine.png`;
    } else if (hour >= 11 && hour < 17) {
        timeIcon = `${import.meta.env.BASE_URL}Glossy Golden Sun Icon.png`;
    } else {
        timeIcon = `${import.meta.env.BASE_URL}Glowing Blue Full Moon Cutout.png`;
    }

    return (
        <div className="w-full min-h-40 lg:h-[30%] flex items-center justify-between gap-2">

            <div className="flex flex-col justify-between h-full flex-1 min-w-0">

                <h1 className="text-2xl sm:text-3xl font-bold">
                    {location?.name ? 
                    <>
                    {location?.name}
                    </>:
                    <>
                    Kolkata
                    </>
                }

                    <small className="block text-xs sm:text-[13px] font-normal mt-1">
                        Chance of rain: {probability?.[0]}%
                    </small>
                </h1>

                <h3 className="text-5xl sm:text-6xl font-bold mt-6 lg:mt-0">
                    {weather.current.temperature_2m}
                    <span className="text-xl"> ℃</span>
                </h3>

            </div>

            <div className="w-[40%] sm:w-[45%] lg:w-[40%] h-36 sm:h-40 flex items-center justify-center shrink-0">
                <img
                    className="w-full h-full object-contain"
                    src={timeIcon}
                    alt="Current weather"
                />
            </div>

        </div>
    );
};

export default Second1;