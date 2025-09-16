import Button from "../button"
import { type HeaderDetailType } from "../../lib/types"

export default function HeaderDetails({title="Some Title", symbol="As", companyName="Company Name"}: HeaderDetailType) {
    return (
        <div className="relative bg-[url(/src/assets/Office.jpg)] bg-center h-45 rounded-tr-md">
            <div className="flex items-start gap-4 absolute -bottom-3.5 left-12">
                <div className="pt-3 pb-5 px-2 flex items-center justify-center bg-amber-300 rounded-sm font-semibold text-2xl">
                    {symbol}
                </div>
                <div className="flex-3/5 flex flex-col justify-center text-white">
                    <h1 className="font-semibold text-2xl/6">{title}</h1>
                    <h6 className="italic text-sm">{companyName}</h6>
                </div>
            </div>
            <div className="absolute top-3 right-4">
                <Button bgColor="bg-sky-600" textColor="text-white" buttonType="Primary">APPLY</Button>
            </div>
        </div>
    )
}