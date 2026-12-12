/**
 * Red "*" after a required field's label. Not in the design; uses the same red as
 * the validation errors. Hidden from screen readers, which announce the field's
 * `required` / `aria-required` instead.
 */
const RequiredMark = () => (
    <span aria-hidden="true" className="ml-0.5 text-[#D92D20]">
        *
    </span>
);

export default RequiredMark;
