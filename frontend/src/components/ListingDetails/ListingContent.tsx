import HeaderDetails from "./headerDetails"
import ListingsDetails from "./listingDetails"
import { useAppContext } from "../../context/AppContext"

export default function ListingContent() {
    const { listingContent } = useAppContext()

    const { 
        post_title = "", 
        company_details: { 
            symbol = "", 
            name = "" 
        } = {},
        job_qualifications = [],
        company_reviews = [],
    } = listingContent || {}

    return (
        <div className="bg-gray-100 rounded-tr-md h-full">
            <HeaderDetails title={post_title} symbol={symbol} companyName={name}/>
            <ListingsDetails 
                            qualifications = {job_qualifications}
                            companyReviews = {company_reviews}
            />
        </div>
    )
}