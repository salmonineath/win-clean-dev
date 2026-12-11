type StepHeadingProps = {
    title: string;
    description: string;
};

/** House icon from the mobile design's step heading. */
const HomeIcon = ({ className }: { className?: string }) => (
    <svg viewBox="51 461 36 36" fill="currentColor" aria-hidden="true" className={className}>
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M85.5399 473.125L72.1759 462.138C70.3299 460.62 67.6679 460.62 65.8219 462.138L52.4598 473.125C51.3378 474.047 50.8038 475.502 51.0638 476.93L53.974 492.895C54.408 495.271 56.4779 496.999 58.8919 496.999H79.1039C81.5199 496.999 83.5898 495.271 84.0218 492.895L86.9317 476.929C87.1957 475.505 86.6619 474.047 85.5399 473.125ZM72.9998 490.501H64.9998C64.1718 490.501 63.4998 489.829 63.4998 489.001C63.4998 488.173 64.1718 487.501 64.9998 487.501H72.9998C73.8278 487.501 74.4998 488.173 74.4998 489.001C74.4998 489.829 73.8278 490.501 72.9998 490.501Z"
        />
    </svg>
);

const StepHeading = ({ title, description }: StepHeadingProps) => (
    <div className="flex items-start gap-3">
        {/* The icon tile only appears in the mobile design. */}
        <span className="flex size-[74px] shrink-0 items-center justify-center rounded-2xl bg-[#D9EEF8] xl:hidden">
            <HomeIcon className="size-9 text-[#2565B3]" />
        </span>
        <div>
            <h2 className="text-2xl leading-8 text-[#181D27]">{title}</h2>
            <p className="mt-3 text-xl leading-[30px] text-[#181D27]/70 xl:mt-[2px] xl:leading-8">{description}</p>
        </div>
    </div>
);

export default StepHeading;
