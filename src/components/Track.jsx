import { useContext } from "react";
import { TrackContext } from "../context/TrackCTX";
import AudioSpinner from "./Audio";
import { useState } from "react";


function Track({ src, img, name, singers, album, date, duration, index }) {
    const [play, setPlay] = useState(false)
    const { track, setTrack } = useContext(TrackContext)

    return (
        <div
            onClick={() => 
                {
                    setPlay(!play)
                    setTrack({ isPlaying: !play, img, name, singers, album, date, duration, index, src })
                }
            }
            className="track grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 lg:gap-x-0 lg:grid-cols-5 items-center px-2 lg:px-5 py-2 rounded cursor-pointer hover:bg-[#2a2a2a]"
        >
            <div className="flex items-center gap-3 lg:gap-5 min-w-0 lg:col-start-1 lg:col-end-3">
                {
                    index === track?.index ? <AudioSpinner /> :
                        <span className="text-lg">{index + 1}</span>
                }
                <img className="shrink-0 w-11 h-11 rounded" src={img} alt={name} />
                <div className="min-w-0">
                    <h4 className="truncate lg:whitespace-normal text-white cursor-pointer hover:underline">{name}</h4>
                    <h4 className="truncate lg:whitespace-normal text-sm hover:underline">{singers}</h4>
                </div>
            </div>

            <h4 className="hidden lg:block">{album}</h4>
            <h4 className="hidden lg:block">{date}</h4>
            <h4 className="flex justify-center">{duration}</h4>
        </div>
    );
}

export default Track;