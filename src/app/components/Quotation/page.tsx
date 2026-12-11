import { Inter } from "next/font/google"
import QuotationForm from "./form/QuotationForm"
import OfficeInformation from "./office/OfficeInformation"

const inter = Inter({ subsets: ["latin"] })

export function ContactSection() {
    return (
        <section className={`${inter.className} bg-[#1A5192] px-4 pb-[84px] lg:px-[100px]`}>
            <div className="mx-auto max-w-[1240px]">
                <QuotationForm />
                <div className="mt-[148px]">
                    <OfficeInformation />
                </div>
            </div>
        </section>
    )
}
