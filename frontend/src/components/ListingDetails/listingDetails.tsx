import Quote from "./quote";
import Tag from "./tag";
import Titles from "./titles";
import ListingDescription from "./listingDescription";
import { type ListingDetailsType } from "../../lib/types";


export default function ListingsDetails({qualifications, companyReviews}: ListingDetailsType) {

    return (
    <div className="flex flex-col items-center gap-14 px-12">
        <div className="flex items-center gap-4 mt-6">
            <ListingDescription/>
        </div>
        <div className="flex gap-6">
            <Titles 
                header="Qualication" 
                text="Other qualifications may apply" 
            />
            <div className="flex items-center gap-3 flex-wrap">
                {
                    qualifications.map(({qualification, optional}) => {
                        if (optional) {
                            return <Tag>Optional:  {qualification}</Tag>
                        } else {
                            return <Tag>{qualification}</Tag>
                        }
                    }) 
                }
            </div>
        </div>

        <div className="flex gap-6">
            <Titles 
                header="Company Reviews" 
                text="Recent things people are saying" 
            />
            <div className="grid grid-cols-2 gap-6">
                { companyReviews.map((rev) => <Quote>{rev}</Quote>) }
            </div>
        </div>
    </div>
    );
}
