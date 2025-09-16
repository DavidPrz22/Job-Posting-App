import { type childrenProp } from "../../lib/types"

export default function Tag({children}: childrenProp) {
    return (
        <div className="p-2 rounded-sm text-xs bg-gray-200 cursor-pointer">
            {children}
        </div>
    )
}