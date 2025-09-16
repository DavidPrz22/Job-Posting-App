import { type listingTitles } from "../../lib/types";

export default function Titles({header, text}: listingTitles) {
    return (
        <div>
            <div className="font-bold text-md">{header}</div>
            <div className="text-xs">{text}</div>
        </div>
    )
}