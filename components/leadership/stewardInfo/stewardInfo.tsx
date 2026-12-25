
"use client";

import { useRef, useState } from "react";
import type { MouseEvent } from "react";
import NextImage from "next/image";
import StewardInfoPopup from "../stewardInfoPopup/stewardInfoPopup";

import styles from "./stewardInfo.module.css";

export type Steward = {
    id: number;
    name: string;
    role: string;
    durationServed: string;
    description: string;
    iconImg: string;
    images: string[];
    fav_bible_verse: Record<string, string>;
};

type Props = {
    steward: Steward;
};

type PopupInfo = {
    title: string;
    subtitle?: string;
    description: string;
};

const buttonPositions = [
    { top: "15%", left: "20%" },
    { top: "25%", left: "50%" },
    { top: "60%", left: "10%" },
    { top: "60%", left: "60%" },
];

export default function StewardInfo({ steward }: Props) {

    const portraitRef = useRef<HTMLDivElement>(null);
    const galleryRef = useRef<HTMLDivElement>(null);

    const [activePopup, setActivePopup] = useState<number | null>(null);
    const [currentImage, setCurrentImage] = useState(0);

    const [popupPosition, setPopupPosition] = useState({
        x: 0,
        y: 0,
        width: 0,
        height: 0,
    });

    const popupInfo: PopupInfo[] = [
        {
            title: steward.name,
            subtitle: steward.role,
            description: `Duration of service: ${steward.durationServed}`,
        },
        {
            title: "Responsibilities & Contributions",
            description: steward.description,
        },
        {
            title: "Favourite Bible Verses",
            description: Object.entries(
                steward.fav_bible_verse ?? {}
            )
                .map(([verse, significance]) =>
                    `${verse}\n${significance}`
                )
                .join("\n\n") || "No Bible verses have been added yet.",
        },
    ];

    const handlePopupClick = (
        index: number,
        event: MouseEvent<HTMLButtonElement>
    ) => {
        // Bottom-right button opens the image gallery
        if (index === 3) {
            setActivePopup(null);

            galleryRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });

            return;
        }

        const container = portraitRef.current;

        if (!container) return;

        const containerRect = container.getBoundingClientRect();
        const buttonRect = event.currentTarget.getBoundingClientRect();

        setPopupPosition({
            x: buttonRect.left + buttonRect.width / 2 - containerRect.left,
            y: buttonRect.top + buttonRect.height / 2 - containerRect.top,
            width: containerRect.width,
            height: containerRect.height,
        });

        setActivePopup(index);
    };

    const closePopup = () => {
        setActivePopup(null);
    };

    const images = steward.images ?? [];

    const previousImage = () => {
        setCurrentImage((previous) =>
            previous === 0 ? images.length - 1 : previous - 1
        );
    };

    const nextImage = () => {
        setCurrentImage((previous) =>
            previous === images.length - 1 ? 0 : previous + 1
        );
    };

    return (
        <div className={styles.div_stewardInfo_mn}>

            {/* =========================
                STEWARD PORTRAIT
            ========================= */}

            <div
                ref={portraitRef}
                className={styles.div_stewardPortrait}
            >

                <NextImage
                    src={steward.iconImg.trim()}
                    alt={steward.name}
                    width={1000}
                    height={1000}
                    priority
                    className={styles.img_stewardPortrait}
                />

                {/* FLOATING INFORMATION BUTTONS */}

                {buttonPositions.map((position, index) => (
                    <button
                        key={index}
                        type="button"
                        className={styles.btn_stewardInfo}
                        style={position}
                        onClick={(event) =>
                            handlePopupClick(index, event)
                        }
                        aria-label={
                            index === 3
                                ? "View photo gallery"
                                : `View ${popupInfo[index].title}`
                        }
                        aria-expanded={activePopup === index}
                    >
                        +
                    </button>
                ))}

                {/* INFORMATION POPUP */}

                {activePopup !== null && (
                    <StewardInfoPopup
                        title={popupInfo[activePopup].title}
                        subtitle={popupInfo[activePopup].subtitle}
                        description={popupInfo[activePopup].description}
                        onClose={closePopup}
                        x={popupPosition.x}
                        y={popupPosition.y}
                        containerWidth={popupPosition.width}
                        containerHeight={popupPosition.height}
                    />
                )}

            </div>

            <div id='greenSeperator'/>

            {/* =========================
                IMAGE GALLERY
            ========================= */}

            {images.length > 0 && (
                <div ref={galleryRef} className={styles.div_stewardGallery}>

                    <h2>A little Insight</h2>

                    <div className={styles.div_galleryCarousel}>

                        {images.length > 1 && (
                            <button
                                type="button"
                                className={`${styles.btn_galleryNav} ${styles.btn_galleryPrev}`}
                                onClick={previousImage}
                                aria-label="Previous image"
                            >
                                &#10094;
                            </button>
                        )}

                        <div className={styles.div_galleryViewport}>

                            <div
                                className={styles.div_galleryTrack}
                                style={{
                                    transform: `translateX(-${currentImage * 100}%)`,
                                }}
                            >
                                {images.map((image, index) => (
                                    <div
                                        key={`${steward.id}-${index}`}
                                        className={styles.div_gallerySlide}
                                    >
                                        <NextImage
                                            src={image.trim()}
                                            alt={`${steward.name} gallery image ${index + 1}`}
                                            width={1000}
                                            height={700}
                                            className={styles.img_gallery}
                                        />
                                    </div>
                                ))}
                            </div>

                        </div>

                        {images.length > 1 && (
                            <button
                                type="button"
                                className={`${styles.btn_galleryNav} ${styles.btn_galleryNext}`}
                                onClick={nextImage}
                                aria-label="Next image"
                            >
                                &#10095;
                            </button>
                        )}

                    </div>

                    <p className={styles.p_galleryCounter}>
                        {currentImage + 1} / {images.length}
                    </p>

                </div>
            )}

        </div>
    );
}
