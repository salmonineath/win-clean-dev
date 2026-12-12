const SectionHeading = () => {
    return (
        <div className="flex flex-col gap-[19px] text-white xl:flex-row xl:items-start xl:justify-between xl:gap-6">
            <div className="flex items-center gap-[27px] xl:items-start xl:gap-[41px]">
                <span className="text-5xl leading-none xl:text-6xl xl:leading-[72px]">06</span>
                {/* On mobile the design breaks the title onto two lines ("Contact / information"). */}
                <h2
                    id="contact-heading"
                    className="w-min text-3xl leading-9 xl:mt-[6.5px] xl:w-auto xl:text-5xl xl:whitespace-nowrap xl:leading-[56px]"
                >
                    Contact information
                </h2>
            </div>
            <p className="text-2xl leading-8 text-white/70 xl:mt-[5px] xl:w-[486px] xl:shrink-0 xl:text-xl xl:leading-[30px]">
                Our office is on Street 154, in Daun Penh, central Phnom Penh.
            </p>
        </div>
    );
};

export default SectionHeading;
