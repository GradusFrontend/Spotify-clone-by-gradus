import { CiSearch } from "react-icons/ci";
import { RxCross2 } from "react-icons/rx";
import BestResult from "../components/BestResult";
import MiniTrack from "../components/MiniTrack";
import Singer from "../components/Singer";
import MultiCard from "../components/MultiCard";
import { useState } from "react";
import axios from "axios";
import { artistsString, toMinutes } from "../helpers/utils";
import { Link } from "react-router-dom";



function Search() {
    const URL = import.meta.env.VITE_API_URL
    const token = localStorage.getItem('token')

    const [results, setResults] = useState(null)

    return (
        <>
            <div className="searchInpBox text-white bg-[#2a2a2a] rounded-full flex items-center justify-between mx-4 lg:mx-0 lg:w-[30%] px-2.5 lg:absolute lg:top-3 lg:left-[430px]">
                <div className="right flex flex-1 lg:flex-initial items-center gap-2">
                    <CiSearch color="white" size={21} />
                    <input
                        onKeyUp={(e) => {
                            if (e.target.value.trim().length >= 1) {
                                axios.get(`${URL}/search?q=${e.target.value}&type=album%2Cplaylist%2Ctrack%2Cartist%2Cshow&limit=5`, {
                                    headers: {
                                        Authorization: `Bearer ${token}`
                                    }
                                })
                                    .then(res => {
                                        setResults(res.data)
                                    })
                            }
                        }}
                        className="h-full w-[100%] bg-[#2a2a2a] outline-none py-4" placeholder="Что хочешь включить?" type="text" name="query" id="queryInput" />
                </div>
                <button><RxCross2 size={21} /></button>
            </div>

            {
                results ? (
                    <>
                        <main className="px-4 lg:pl-[345px] lg:pr-0 h-fit lg:mr-10 mt-6 text-white flex flex-col lg:flex-row gap-8 lg:gap-5 justify-between">
                            <section className="w-full lg:w-[40%]">
                                <h2 className="text-2xl lg:text-3xl font-bold mb-5">Лучший результат</h2>
                                <BestResult
                                    img={results.tracks.items[0].album.images[0]?.url}
                                    name={results.tracks.items[0].name}
                                    singers={artistsString(results.tracks.items[0].artists)}
                                    duration={toMinutes(results.tracks.items[0].duration_ms)}
                                    album={results.tracks.items[0].album.name}
                                    date={results.tracks.items[0].album.release_date}
                                    src={results.tracks.items[0].preview_url}
                                    index={0}
                                    key={results.tracks.items[0].id}
                                />
                            </section>

                            <section className="result_tracks w-full lg:w-[60%]">
                                <h2 className="text-2xl lg:text-3xl font-bold mb-5">Треки</h2>
                                <div className="results flex flex-col">
                                    {
                                        results.tracks.items.slice(1, results.tracks.items.length + 1).map((item, idx) => (

                                            <MiniTrack
                                                img={item.album.images[0]?.url}
                                                name={item.name}
                                                singers={artistsString(item.artists)}
                                                duration={toMinutes(item.duration_ms)}
                                                album={item.album.name}
                                                date={item.album.release_date}
                                                src={item.preview_url}
                                                index={idx}
                                                key={idx}
                                            />
                                        ))
                                    }
                                </div>
                            </section>
                        </main>

                        <section className="songers px-4 lg:pl-[345px] lg:pr-0 mt-8 text-white">
                            <h2 className="text-2xl lg:text-3xl font-bold mb-5">Исполнители</h2>

                            <div className="singers grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
                                {
                                    results.artists.items.map((item, idx) => (

                                        <Singer
                                            key={idx}
                                            nickName={item?.name}
                                            img_src={item?.images[0]?.url}
                                            role={item?.type}
                                        />
                                    ))
                                }
                            </div>
                        </section>

                        <section className="albums px-4 lg:pl-[345px] lg:pr-0 mt-8 text-white">
                            <h2 className="text-2xl lg:text-3xl font-bold mb-5">Альбомы</h2>

                            <div className="albums_grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
                                {
                                    results.albums.items.map((item, idx) => (
                                        <Link to={'/playlist/' + item.id}>
                                            <MultiCard
                                                key={idx}
                                                img_src={item?.images[0]?.url}
                                                title={item?.name}
                                                subtitle={item?.type}
                                            />
                                        </Link>
                                    ))
                                }
                            </div>
                        </section>

                        <section className="playlists px-4 lg:pl-[345px] lg:pr-0 mt-8 text-white">
                            <h2 className="text-2xl lg:text-3xl font-bold mb-5">Плейлисты</h2>

                            <div className="playlists_grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
                                {
                                    results.playlists.items.map((item, idx) => (
                                        <Link to={'/playlist/' + item.id}>
                                            <MultiCard
                                                key={item.id}
                                                img_src={item.images[0].url}
                                                title={item.name}
                                                subtitle={item.type}
                                            />
                                        </Link>

                                    ))
                                }
                            </div>
                        </section>

                        <section className="podcasts px-4 lg:pl-[345px] lg:pr-0 mt-8 text-white">
                            <h2 className="text-2xl lg:text-3xl font-bold mb-5">Подкасты</h2>

                            <div className="podcasts_grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
                                {
                                    results.shows.items.map((item, idx) => (
                                        <Link to={'/playlist/' + item.id}>
                                            <MultiCard
                                                key={item.id}
                                                img_src={item.images[0].url}
                                                title={item.name}
                                                subtitle={item.type}
                                            />
                                        </Link>

                                    ))
                                }
                            </div>
                        </section>
                    </>
                ) : (
                    <div className="px-4 lg:pl-[340px] lg:pr-0 mt-10 text-white text-center lg:text-left lg:w-[90%] flex justify-center">
                        <h2 className="text-2xl lg:text-4xl font-semibold">Попробуйте что-нибудь найти</h2>
                    </div>
                )
            }
        </>
    );
}

export default Search;