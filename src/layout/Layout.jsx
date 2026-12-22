import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import ProfileMenu from "../components/ProfileMenu";
import { TiHome } from "react-icons/ti";
import { AiFillHome } from "react-icons/ai";
import { CiSearch } from "react-icons/ci";
import { BiLibrary } from "react-icons/bi";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Player from "../components/Player";


export default function Layout() {
    const [token, setToken] = useState('')
    const navigate = useNavigate()
    
    useEffect(() => {
        let token = localStorage.getItem('token')
        let hash = location.hash
    
        if(!token && hash) {
            token = hash.split('=')[1].split('&')[0]
            location.href = ''
            localStorage.setItem('token', token)
        }

        setToken(token)
    }, [])

    if(!token) {
        navigate('/login')
    }
    
    return (
        <>
            <header className="w-full flex justify-between items-center px-4 lg:pl-[340px] lg:pr-10 py-3 lg:py-5 z-10">
                <div className="flex items-center gap-1">
                    <button
                    onClick={() => navigate(-1)}
                     className="bg-[#131313] rounded-full p-2">
                        <MdKeyboardArrowLeft size={24} color="white" />
                    </button>
                    <button
                    onClick={() => navigate(+1)}
                     className="bg-[#131313] rounded-full p-2">
                        <MdKeyboardArrowRight size={24} color="white" />
                    </button>
                </div>

                <ProfileMenu></ProfileMenu>
            </header>
            <aside className="w-[300px] bg-black px-2.5 py-8 fixed z-10 top-0 left-0 bottom-0 hidden lg:flex flex-col items-start gap-7">
                <img src="/icons/big-logo.svg" alt="logo" className="pl-6" />
                <nav className="w-full">
                    <ul className="w-full">
                        <Link to={'/'}>
                            <li className="text-white flex items-center justify-start gap-6 py-3 px-6 cursor-pointer w-full select-none rounded-md hover:bg-[#303030] ">
                                <AiFillHome color="white" size={26} />
                                <span className="text-lg font-bold">Home</span>
                            </li>
                        </Link>
                        <Link to={'/search'}>
                            <li className="text-white flex items-center justify-start gap-6 py-3 px-6 cursor-pointer w-full select-none rounded-md hover:bg-[#303030] ">
                                <CiSearch color="white" size={26} />
                                <span className="text-lg font-bold">Search</span>
                            </li>
                        </Link>
                        <Link to={'/library'}>
                            <li className="text-white flex items-center justify-start gap-6 py-3 px-6 cursor-pointer w-full select-none rounded-md hover:bg-[#303030] ">
                                <BiLibrary color="white" size={26} />
                                <span className="text-lg font-bold">Library</span>
                            </li>
                        </Link>
                    </ul>
                </nav>
            </aside>
            <div className="pb-44 lg:pb-[130px]">
                <Outlet />
            </div>
            <Player />
            <nav className="lg:hidden fixed left-0 right-0 bottom-0 h-16 bg-black z-20 grid grid-cols-3 text-white">
                <Link to={'/'} className="flex flex-col items-center justify-center gap-1">
                    <AiFillHome size={24} />
                    <span className="text-xs">Home</span>
                </Link>
                <Link to={'/search'} className="flex flex-col items-center justify-center gap-1">
                    <CiSearch size={24} />
                    <span className="text-xs">Search</span>
                </Link>
                <Link to={'/library'} className="flex flex-col items-center justify-center gap-1">
                    <BiLibrary size={24} />
                    <span className="text-xs">Library</span>
                </Link>
            </nav>
        </>
    )
}