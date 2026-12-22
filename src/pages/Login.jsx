import { useLocation } from "react-router-dom";
import { login } from "../helpers/auth";

function Login() {
    const failed = new URLSearchParams(useLocation().search).has('failed')

    return ( 
        <main className=" w-screen h-screen flex items-center justify-center">
            <section className="flex items-center flex-col gap-6 w-[400px] max-w-full px-4 text-center text-white">
                <img className="w-[50%] object-contain" src="/icons/big-logo.svg" alt="logo" />
                <h2 className="text-3xl">Войти с помощью Spotify</h2>
                {failed && <p className="text-[#ff8a8a]">Не удалось войти. Попробуйте ещё раз.</p>}
                <button onClick={login} className="text-black font-medium bg-[#1cd55f] rounded px-5 py-2 transition duration-300 ease-in-out hover:bg-[#1cd541] hover:scale-[1.05]">Login with Spotify</button>
            </section>
        </main>
     );
}

export default Login;