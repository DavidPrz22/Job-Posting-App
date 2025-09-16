import FilterBar from "./filterBar"
import Listings from "./listings"

export default function SideBar() {
    return (
        <div className="bg-white rounded-tl-md overflow-auto overscroll-auto h-full">
            <FilterBar />
            <Listings />
        </div>
    )
}