import { useContactText } from "../useContactText";
import { CloseIcon, InfoCircleIcon } from "./icons";

type DraftBannerProps = {
    /** Discards the restored answers and starts the form again. */
    onClear: () => void;
    /** Hides the banner and keeps the answers. */
    onDismiss: () => void;
};

/** Shown above the step after a saved draft was put back into the form. */
const DraftBanner = ({ onClear, onDismiss }: DraftBannerProps) => {
    const { t } = useContactText();
    return (
    <div
        role="status"
        className="mb-2.5 flex min-h-[51px] items-center gap-3 border-l-2 border-[#D5D7DA] bg-[#F2F9FD] py-3 pr-3 pl-4 xl:mb-[21.5px] xl:gap-8 xl:py-[13.5px] xl:pr-8 xl:pl-8"
    >
        <InfoCircleIcon className="size-6 shrink-0 text-[#2565B3]" />
        <p className="flex-1 text-sm leading-5 text-[#181D27] xl:text-base xl:leading-6">
            {t("form.draft.restored")}{" "}
            <button
                type="button"
                onClick={onClear}
                className="text-[#2E90FA] underline decoration-1 underline-offset-[3px]"
            >
                {t("form.draft.clear")}
            </button>
        </p>
        <button
            type="button"
            onClick={onDismiss}
            aria-label={t("form.draft.dismiss")}
            className="shrink-0 text-[#2565B3]"
        >
            <CloseIcon className="size-6" />
        </button>
    </div>
    );
};

export default DraftBanner;
