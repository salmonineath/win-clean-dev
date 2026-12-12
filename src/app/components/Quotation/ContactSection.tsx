import { Inter } from "next/font/google"
import { SECTION_IDS } from "@/app/layouts/navLinks"
import QuotationForm from "./form/QuotationForm"
import OfficeInformation from "./office/OfficeInformation"
import SectionHeading from "./SectionHeading"

const inter = Inter({ subsets: ["latin"] })

export function ContactSection() {
    return (
        <section
            aria-labelledby="contact-heading"
            className={`${inter.className} bg-[#1A5192] px-4 pt-[57px] xl:px-[100px] xl:pt-[120px] xl:pb-[84px]`}
        >
            <div className="mx-auto max-w-[1240px]">
                <SectionHeading />
                <div id={SECTION_IDS.requestQuote} className="mt-6 xl:mt-[72px]">
                    <QuotationForm />
                </div>
                <div id={SECTION_IDS.contact} className="mt-[47px] xl:mt-[148px]">
                    <OfficeInformation />
                </div>
            </div>
        </section>
    )
}
