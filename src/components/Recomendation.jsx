


export default function Recomendation({img, title}) {
    return (
        <div className=" flex justify-start items-center gap-2.5 lg:gap-5 w-full lg:w-[260px] overflow-hidden rounded transition ease-in-out duration-300 bg-[#303030] select-none cursor-pointer hover:bg-[#3f3f3f] ">
            <img className="shrink-0 w-14 h-14 lg:w-[70px] lg:h-[70px] object-contain" src={img} alt="recomendation" />
            <h4 className="text-sm lg:text-base leading-4 lg:leading-4 flex-1 min-w-0 lg:flex-none lg:w-[50%] max-h-[2lh] overflow-y-hidden font-semibold">{title}</h4>
        </div>
    )
}