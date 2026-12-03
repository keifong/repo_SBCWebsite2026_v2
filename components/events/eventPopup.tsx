"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

import styles from "./eventPopup.module.css";
import type { EventItem } from "@/app/(main)/events/eventsData";

import brickWall from "@/public/brickWall.png";

interface EventPopupProps {
    event: EventItem;
    onClose: () => void;
}

export default function EventPopup({
    event,
    onClose,
}: EventPopupProps) {
    const [mounted, setMounted] = useState(false);

    const carouselRef = useRef<HTMLDivElement>(null);

    
    // Automatically scroll through event images on desktop and mobile
    useEffect(() => {
        // Wait until the popup has mounted
        if (!mounted || event.images.length <= 1) return;

        const carousel = carouselRef.current;

        if (!carousel) return;

        const interval = setInterval(() => {
            const firstImage = carousel.firstElementChild as HTMLElement | null;

            if (!firstImage) return;

            const imageWidth = firstImage.getBoundingClientRect().width;

            const gap =
                parseFloat(getComputedStyle(carousel).gap) || 0;

            const step = imageWidth + gap;

            const maxScroll =
                carousel.scrollWidth - carousel.clientWidth;

            if (maxScroll <= 0) return;

            // Return to the beginning after reaching the end
            if (carousel.scrollLeft >= maxScroll - 2) {
                carousel.scrollTo({
                    left: 0,
                    behavior: "smooth",
                });
            } else {
                // Move to the next image
                carousel.scrollTo({
                    left: Math.min(
                        carousel.scrollLeft + step,
                        maxScroll
                    ),
                    behavior: "smooth",
                });
            }
        }, 3000);

        return () => clearInterval(interval);

    }, [mounted, event.id, event.images.length]);

    
    
    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [mounted]);

    if (!mounted) return null;

    return createPortal(
        <div
            className={styles.div_overlay_background}
            onClick={onClose}
        >
            <div
                className={`div_column ${styles.div_popup}`}
                onClick={(e) => e.stopPropagation()}
            >
                <Image
                    src={brickWall}
                    className={styles.o_bw}
                    alt=""
                    aria-hidden="true"
                    width={200}
                    height={200}
                />

                <Image
                    src={brickWall}
                    className={styles.o_bw2}
                    alt=""
                    aria-hidden="true"
                    width={200}
                    height={200}
                />

                <div className={styles.div_popup_scroll}>
                <button
                    type="button"
                    className={styles.popup_close}
                    onClick={onClose}
                    aria-label="Close event details"
                >
                    &times;
                </button>

                {event.images.length > 0 && (
                    <Image
                        className={styles.popup_primeImage}
                        src={event.images[0]}
                        alt={event.title}
                        width={1920}
                        height={1080}
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                )}

                <div
                    className={`div_row ${styles.div_overlay_title}`}
                >
                    <div
                        className={`div_column ${styles.div_overlay_header}`}
                    >
                        <h1>{event.title}</h1>
                        <h3>{event.dateTime}</h3>
                        <h3>Venue: {event.venue}</h3>
                    </div>

                    <button className={styles.btn_overlayCU}>
                        Contact Us
                    </button>
                </div>

                <p className={styles.p_overlay_des}>
                    {event.description}
                </p>

                <h3 style={{ fontFamily: "Oxygen" }}>
                    Take a look
                </h3>

                {event.images.length > 0 ? (
                    <div
                        className={styles.div_overlay_carousel}
                        ref={carouselRef}
                    >
                        {event.images.map((img, index) => (
                            <Image
                                src={img}
                                key={`${event.id}-${index}`}
                                alt={`${event.title} photo ${index + 1}`}
                                className={styles.img_popup_carou}
                                width={600}
                                height={400}
                                sizes="(max-width: 768px) 40vw, 14vw"
                            />
                        ))}
                    </div>
                ) : (
                    <p>No additional images available.</p>
                )}

                {/* <Image
                    src={brickWall}
                    className={styles.o_bw}
                    alt=""
                    aria-hidden="true"
                    width={200}
                    height={200}
                />

                <Image
                    src={brickWall}
                    className={styles.o_bw2}
                    alt=""
                    aria-hidden="true"
                    width={200}
                    height={200}
                /> */}
            </div>    
            </div>
        </div>,
        document.body
    );
}
