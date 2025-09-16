import { useAppContext } from "../../context/AppContext";
import { API } from "../../lib/types";

export default function InputSection() {

    const { setSideBarListings } = useAppContext();

    async function fetchData (event: React.KeyboardEvent<HTMLInputElement>) {
        try {
            if (event.key === 'Enter') {
                const inputElement = event.currentTarget
                inputElement.blur()

                const response = await fetch(`${API}/entries/?search=${inputElement.value}`);
                const result = await response.json();
                console.log(result)
                setSideBarListings(()=> result)
            }
        } catch (error) {
        console.error('Error fetching data:', error);
        }
    
    };

    return (
        <div className="w-1/2 relative">
            <input  onKeyDown={fetchData}
                    className="w-full py-3 pl-10 pr-4 border-none outline-none bg-white text-xs font-semibold rounded-sm" 
                    type="text"/>
            <i className="absolute left-3 top-1/2 -translate-y-1/2 fa-solid fa-magnifying-glass"></i>
        </div>
    )
}

