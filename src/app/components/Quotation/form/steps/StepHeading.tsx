type StepHeadingProps = {
    title: string;
    description: string;
};

const StepHeading = ({ title, description }: StepHeadingProps) => (
    <>
        <h2 className="text-2xl leading-8 text-[#181D27]">{title}</h2>
        <p className="mt-[2px] text-xl leading-8 text-[#181D27]/70">{description}</p>
    </>
);

export default StepHeading;
