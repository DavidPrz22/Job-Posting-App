import type React from "react"

export type childrenProp = {
    children: React.ReactNode
}

export const API: string = import.meta.env.VITE_API_URL as string;

export type buttonProp = {
    children: React.ReactNode,
    buttonType: buttonTypes,
    buttonState?: filterTypes,
    onClick?: (buttonState: filterTypes) => unknown,
    bgColor?: string,
    textColor?: string,
}

type buttonTypes = 'Primary' | 'Secondary';

export type cardProp = {
    logo: string,
    header: string,
    footer: string,
    days: number,
    offerId: number,
    onClick: (offerId: number) => void,
}

export type listingTitles = {
    header: string,
    text: string
}

export type ListingEntry = {
    id: number,
    post_title: string,
    company_details: {
        symbol: string,
        name: string
    }
}

export type filterTypes = 'Relevant' | 'Recent'

export type JobPosting = {
    post_title: string;
    time_availability: "full_time" | "part_time" | "contract"; // Assuming these are possible values
    yearly_salary: string;
    location: string;
    description: string;
    created_at: string;
    company_details: {
        name: string;
        symbol: string;
    };
    job_qualifications: {
        qualification: string;
        optional: boolean;
    }[];
    company_reviews: string[];
};


export type HeaderDetailType = {
    title: string;
    symbol: string;
    companyName: string;
}


export type ListingDetailsType = {
    qualifications: {
                        qualification: string, 
                        optional: boolean
                    }[],
    companyReviews: string[]
}
