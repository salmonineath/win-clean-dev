import type { CSSProperties, ReactNode } from "react";

type PhotoRevealProps = {
  children: ReactNode;
  // The section background, so the photo appears out of the page itself.
  plate: string;
  // Seconds to wait once in view (to follow a neighbouring photo).
  delay?: number;
};

// Image reveal (data-reveal-photo in src/app/motion.css). Put it inside a
// photo's positioned, overflow-hidden box, around the photo (a next/image
// with `fill`): it fills the box like the photo did, so it takes no space.
// When the box scrolls into view a plate in the section colour wipes off to
// the right while the photo settles from a slight zoom.
export const PhotoReveal = ({ children, plate, delay = 0 }: PhotoRevealProps) => (
  <div
    data-reveal-photo=""
    className="absolute inset-0"
    style={{ "--plate": plate, "--delay": `${delay}s` } as CSSProperties}
  >
    <div className="absolute inset-0">{children}</div>
  </div>
);
