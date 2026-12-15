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
            className={`${inter.className} bg-[#1A5192] px-4 pt-[70px] pb-16 xl:px-[100px] xl:pt-[120px] xl:pb-[84px]`}
        >
            <div className="mx-auto max-w-[1240px]">
                <SectionHeading />
                {/* Fades up when scrolled into view (src/app/motion.css). */}
                <div id={SECTION_IDS.requestQuote} data-reveal="" className="mt-6 xl:mt-14">
                    <QuotationForm />
                </div>
                <div id={SECTION_IDS.contact} className="mt-[47px] xl:mt-32">
                    <OfficeInformation />
                </div>
            </div>
        </section>
    )
}
