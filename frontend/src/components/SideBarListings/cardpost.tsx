import type { cardProp } from "../../lib/types";

export default function Card({logo, header, footer, days, offerId, onClick}: cardProp){
    return (
        <li onClick={() => onClick(offerId)} className="flex items-center gap-2 px-4 py-3 border-b border-b-[rgba(0,0,0,0.1)] cursor-pointer hover:bg-gray-200 transition-colors" 
            data-offerid={offerId}>
            
            <div className="w-10 p-3 flex items-center justify-center rounded-sm bg-gray-300 font-semibold text-[1.2rem]">
                {logo}
            </div>
            <div className="flex-3/5 flex flex-col justify-center">
                <h1 className="font-semibold text-[1rem]">{header}</h1>
                <h6 className="italic text-[0.8rem]">{footer}</h6>
            </div>
            <div className="flex flex-col items-center gap-2">
                <i className="fa-solid fa-bookmark text-gray-400"></i>
                <div className="text-[0.75rem]">{days}d</div>
            </div>
        </li>
    )
}