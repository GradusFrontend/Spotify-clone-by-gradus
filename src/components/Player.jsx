import { useContext } from "react";
import { FaRegArrowAltCircleDown } from "react-icons/fa";
import { IoPauseSharp, IoPlay, IoVolumeHigh } from "react-icons/io5";
import { MdSkipPrevious, MdSkipNext } from "react-icons/md";
import { useState } from "react";
import { TrackContext } from "../context/TrackCTX"
import { useEffect } from "react";
import { PLaylistContext } from "../context/PlaylistCTX";
import { artistsString, toMinutes } from "../helpers/utils";
import { useRef } from "react";
// import { PlayerContext } from "../context/PlayerCTX";


export default function Player(params) {
    const { track, setTrack } = useContext(TrackContext)

    const [play, setPlay] = useState(track?.isPlaying || false)
    const [currTime, setCurrTime] = useState(0)
    const { playlist_ctx } = useContext(PLaylistContext)

    const audio_ref = useRef(null)

    useEffect(() => {
        if (track) {
            audio_ref.current.src = track?.src

            if (track.isPlaying) {
                audio_ref.current.play()
                setPlay(true)
            } else {
                audio_ref.current.pause()
                setPlay(false)
            }
        }

    }, [track])

    useEffect(() => {
        if (play) {
            audio_ref.current.play()
        } else {
            audio_ref.current.pause()
        }
    }, [play])


    function updatePlayTime(currTime) {
        let audio = document.querySelector('audio')
        audio.currentTime = currTime
    }


    function playByIndex(index) {
        const item = track && playlist_ctx[index]
        if (!item) return false

        // playlists wrap each track in { track }, top tracks come unwrapped
        const next = item.track || item
        setTrack({
            img: next.album.images[0]?.url,
            name: next.name,
            singers: artistsString(next.artists),
            duration: toMinutes(next.duration_ms),
            album: next.album.name,
            date: next.album.release_date,
            src: next.preview_url,
            index,
            isPlaying: true
        })
        return true
    }

    function nextTrack() {
        return playByIndex(track?.index + 1)
    }

    function prevTrack() {
        return playByIndex(track?.index - 1)
    }


    return (

        <section className="fixed left-0 right-0 bottom-16 lg:bottom-0 lg:h-[116px] bg-[#181818] z-10 flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-3 gap-y-1 px-3 py-2 lg:p-5" >
            <div className="flex items-center gap-3 lg:gap-4 flex-1 lg:flex-none min-w-0" >
                <img
                    className="w-11 h-11 lg:w-[65px] lg:h-[65px] rounded"
                    src={track?.img}
                    alt=""
                />
                <div className="text-white flex flex-col items-start min-w-0 flex-1 text-sm lg:text-base lg:flex-none lg:w-[150px]" >
                    <span className="max-w-full truncate lg:whitespace-normal">{track?.name}</span>
                    <span className="max-w-full truncate lg:whitespace-normal text-[#a7a7a7] lg:text-white">{track?.singers}</span>
                </div>
                <button className="text-white hidden lg:block" >
                    <FaRegArrowAltCircleDown size={18} />
                </button>
            </div>

            <div className="contents lg:flex items-center flex-col justify-center gap-2" >
                <audio
                    controls
                    hidden
                    preload="metadata"
                    ref={audio_ref}
                    onTimeUpdate={(e) => {
                        setCurrTime(e.target.currentTime);
                    }}
                    onEnded={(e) => {
                        if (!nextTrack()) setPlay(false)
                    }}
                />
                <div className="flex items-center gap-2" >
                    <button
                        onClick={prevTrack}
                        className="text-[#c4c4c4]"
                    >
                        <MdSkipPrevious size={24} />
                    </button>
                    <button
                        onClick={() => {
                            setPlay(!play)
                        }}
                        className="p-[8px] text-center bg-white rounded-full" >
                        {
                           play ? <IoPauseSharp size={24} />:  <IoPlay size={24} /> 
                        }
                    </button>
                    <button
                        onClick={nextTrack}
                        className="text-[#c4c4c4]"
                    >
                        <MdSkipNext size={24} />
                    </button>
                </div>
                <div className="w-full flex items-center gap-2 text-xs lg:text-base text-[#c4c4c4]" >
                    <span>00:{String(Math.round(currTime)).padStart(2, '0')}</span>
                    <input
                        onChange={(e) => {
                            updatePlayTime(e.target.value);
                        }}
                        type="range"
                        value={Math.round(currTime)}
                        min={0}
                        max={30}
                        className="custom-range w-full lg:w-[630px]"
                    />
                    <span>00:30</span>
                </div>
            </div>
            <div className="hidden lg:block">
                <button></button>
                <div className="flex items-center gap-2">
                    <IoVolumeHigh color="white" size={24} />
                    <input
                        onChange={(e) => {
                            audio_ref.current.volume = +e.target.value / 10
                        }}
                        min={0} max={10} defaultValue={10} type="range" />
                </div>
                <button></button>
                <button></button>
            </div>
        </section >
    )
}