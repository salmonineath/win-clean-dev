const SectionHeading = () => {
    return (
        <div className="flex flex-col gap-6 text-white lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-[41px] pl-[10px]">
                <span className="text-6xl leading-[72px]">06</span>
                <h2 id="contact-heading" className="mt-[6.5px] text-5xl leading-[56px]">
                    Contact information
                </h2>
            </div>
            <p className="text-2xl leading-8 text-white/70 lg:w-[486px] lg:shrink-0">
                Our office is on Street 154, in Daun Penh, central Phnom Penh.
            </p>
        </div>
    );
};

export default SectionHeading;
