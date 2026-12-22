
export default function MultiCard({ img_src, title, subtitle }) {

    return (
            <div className="rounded w-full lg:w-fit p-2 lg:px-3.5 lg:pt-3 lg:pb-3.5 cursor-pointer transition ease-in-out duration-300 hover:bg-[#202020] flex flex-col ">
                <img className="w-full aspect-square lg:aspect-auto lg:h-full lg:max-w-[180px] lg:max-h-[180px] object-cover mb-3 rounded-lg " src={img_src} alt={title} />
                <h4 className="text-base lg:max-w-[180px]">{title}</h4>
                <span className="text-base font-thin">{subtitle}</span>
            </div>
    )
}