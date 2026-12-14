import Second1 from './Second1';
import Second2 from './Second2';
import Second3 from './Second3';

const Second = ({ weather }) => {
    return (
        <div className="
            flex flex-col
            w-full
            min-w-0
            h-auto
            gap-4
            lg:h-full
        ">
            <Second1 weather={weather} />
            <Second2 weather={weather} />
            <Second3 weather={weather} />
        </div>
    )
}

export default Second