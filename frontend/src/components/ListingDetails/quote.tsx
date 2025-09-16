import { type childrenProp } from "../../lib/types"

export default function Quote({children}: childrenProp) {
    return  (
        <div className="italic relative text-sm">
            <i className="absolute -top-0.5 -left-0.5 text-[rgba(0,0,0,0.2)] fa-solid fa-quote-left"></i>
            {children}
        </div>
    )
}