import { useAppContext } from "../../context/AppContext"
import Button from "../button"

export default function FilterBar(){

    const { setFilterButtonState } = useAppContext()
    

    function changeFilter(state) {
        if (state === 'Relevant') {
            setFilterButtonState(()=> 'Relevant')

        } else if (state === 'Recent') {
            setFilterButtonState(()=> 'Recent')
        }
    }
    return (
        <div className="flex px-5 py-3 justify-between items-center border-b border-b-[rgba(0,0,0,0.1)] ">
            <div className="text-ms">
                <span className="font-semibold">41</span> results</div>
            <div>
        
            <div className="flex items-center gap-1.5">
                <i className="fa-solid fa-filter text-gray-400 cursor-pointer"></i>
                <Button buttonState="Relevant" buttonType="Secondary" onClick={changeFilter}>
                    RELEVANT
                </Button>
                <Button bgColor="bg-gray-300" buttonState="Recent" buttonType="Secondary" onClick={changeFilter}>
                    RECENT
                </Button>
            </div>

            </div>
        </div>
    )
}