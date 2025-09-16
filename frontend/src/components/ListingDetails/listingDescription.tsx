import { useAppContext } from "../../context/AppContext"

export default function ListingDescription() {
    const { listingContent } = useAppContext()

    const { 
        description =   `Are you passionate about building software that makes a
                        difference? Do you enjoy collaboration with a team of fun and
                        smart creative people?`,
        time_availability = "Full-Time",
        yearly_salary= "Money",
        location = "Global",
    } = listingContent || {}
    return (
        <div className="flex flex-col gap-3">
            <div className="flex gap-4 items-center">
            <div className="text-sm text-[Roboto]">4d</div>
            <i className="fa-solid fa-bookmark text-gray-400"></i>
            <h1>
                { description }
            </h1>
            </div>

            <div className="flex items-center justify-center gap-12 ">
                <div className="flex items-center gap-2">
                    <img className="size-5" src="/src/assets/timer.png" alt="" />
                    { time_availability.charAt(0).toUpperCase() + time_availability.slice(1) }
                </div>
                <div className="flex gap-2">
                    <img className="size-5" src="/src/assets/money.png" alt="" />
                    ${ yearly_salary }
                </div>
                <div className="flex gap-2">
                    <img className="size-5" src="/src/assets/location.png" alt="" />
                    { location }
                </div>
            </div>
        </div>
    )
}