import IconSection from "./iconSection"
import InputSection from "./inputSection"


export default function SearchSection() {
    return (
        <div className="bg-sky-700 flex  flex-col items-center gap-5 pt-8 pb-15">
            <IconSection />
            <InputSection />
        </div>
    )
}