import { createContext, useContext, useState } from "react";
import { type childrenProp } from "../lib/types";
import { type filterTypes } from "../lib/types";
import { type ListingEntry } from "../lib/types";
import { type JobPosting } from "../lib/types";

type contextType = {
    filterButtonState: filterTypes,  // Changed from string to filterTypes
    setFilterButtonState: React.Dispatch<React.SetStateAction<filterTypes>>,
    sideBarListings: ListingEntry[] | null,
    setSideBarListings: React.Dispatch<React.SetStateAction<ListingEntry[] | null>>,
    listingContent: JobPosting | null,
    setListingContent: React.Dispatch<React.SetStateAction<JobPosting | null>>,
}

const AppContextProvider = createContext<contextType|null>(null)

export default function AppContext({children} : childrenProp) {

    const [filterButtonState, setFilterButtonState] = useState<filterTypes>('Relevant')
    const [sideBarListings, setSideBarListings] = useState< ListingEntry[] | null >(null)
    const [listingContent, setListingContent] = useState<JobPosting | null>(null)

    return (
        <AppContextProvider 
        value={{
                filterButtonState, setFilterButtonState,
                sideBarListings, setSideBarListings,
                listingContent, setListingContent
            }}>
            {children}
        </AppContextProvider>
    )
}

export function useAppContext(){

    const context = useContext(AppContextProvider);
    if (!context) throw new Error("Component must be within AppContextProvider Children")
    return context;
}
