"use client";

import { useEffect, useRef, useState } from "react";

import { PhotoReveal } from "@/app/components/motion/PhotoReveal";

type OfficeVideoProps = {
    /** Colour of the plate that wipes away when the video scrolls in. */
    plate: string;
    label: string;
    pauseLabel: string;
    playLabel: string;
};

/**
 * Background video of the office. It plays only while it is on screen and
 * pauses off-screen; with reduced motion it never starts by itself (the photo
 * poster shows). The button pauses or plays it at any time, and a pause by
 * the visitor sticks until they press play.
 */
const OfficeVideo = ({ plate, label, pauseLabel, playLabel }: OfficeVideoProps) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [playing, setPlaying] = useState(false);
    // null: automatic (plays while visible); true / false: the visitor's choice.
    const [paused, setPaused] = useState<boolean | null>(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let visible = false;

        const update = () => {
            const play = visible && (paused === false || (paused === null && !reducedMotion.matches));
            if (play) {
                // Muted, so browsers allow it; a refusal just leaves the poster.
                video.play().catch(() => {});
            } else {
                video.pause();
            }
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                visible = entry.isIntersecting;
                update();
            },
            { threshold: 0.2 },
        );
        observer.observe(video);
        reducedMotion.addEventListener("change", update);
        return () => {
            observer.disconnect();
            reducedMotion.removeEventListener("change", update);
        };
    }, [paused]);

    return (
        <>
            {/* Muted + playsInline so it can play on phones; the photo shows until it plays. */}
            <PhotoReveal plate={plate}>
                <video
                    ref={videoRef}
                    src="/images/office-video.mp4"
                    poster="/images/office-front.webp"
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={label}
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    className="absolute inset-0 size-full object-cover"
                />
            </PhotoReveal>
            {/* Inside the photo's frame line, above the plate. */}
            <button
                type="button"
                onClick={() => setPaused(playing)}
                aria-label={playing ? pauseLabel : playLabel}
                className="absolute right-7 bottom-7 z-10 flex size-9 items-center justify-center rounded-full bg-[#0c1828]/60 text-white transition-colors hover:bg-[#0c1828]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
                <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="currentColor">
                    {playing ? (
                        <path d="M4 2.5h2.5v11H4zM9.5 2.5H12v11H9.5z" />
                    ) : (
                        <path d="M5 2.5v11l9-5.5z" />
                    )}
                </svg>
            </button>
        </>
    );
};

export default OfficeVideo;
