import Card from "./cardpost";
import { useAppContext } from "../../context/AppContext";
import { type ListingEntry } from "../../lib/types";

export default function Listings() {
    const { sideBarListings, setListingContent } = useAppContext();
    
    async function listingDetails(id : number) {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/offers/${id}`)

            if (!response.ok) {
                new Error("Error Fetching Data");
            }
            const result = await response.json()
            console.log(result)
            setListingContent(()=> result)
        } catch (error) {
            console.error('Error fetching data:', error);
        }


    }

    return (
        <ul className="flex flex-col">
            {sideBarListings?.map(({ 
                id, 
                post_title, 
                company_details 
            }: ListingEntry) => (
                <Card
                    logo={company_details.symbol} 
                    header={post_title}
                    footer={company_details.name} 
                    days={2} 
                    offerId={id}
                    key={id}
                    onClick={listingDetails}
                />
            ))}
        </ul>
    );
}