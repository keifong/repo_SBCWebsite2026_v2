
"use client";

import { useEffect, useRef } from "react";
import styles from "./stewardInfoPopup.module.css";

type Props = {
    title: string;
    subtitle?: string;
    description: string;
    onClose: () => void;

    // Position relative to the portrait container
    x: number;
    y: number;

    // Dimensions of the portrait container
    containerWidth: number;
    containerHeight: number;
};

export default function StewardInfoPopup({
    title,
    subtitle,
    description,
    onClose,
    x,
    y,
    containerWidth,
    containerHeight,
}: Props) {

    const popupRef = useRef<HTMLDivElement>(null);

    // Close popup when clicking outside or pressing Escape
    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (
                popupRef.current &&
                !popupRef.current.contains(event.target as Node)
            ) {
                onClose();
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [onClose]);

    // Position popup and keep it inside the portrait container
    useEffect(() => {
        const popup = popupRef.current;
        if (!popup) return;

        const padding = 12;

        const popupWidth = popup.offsetWidth;
        const popupHeight = popup.offsetHeight;

        const maxLeft = Math.max(
            padding,
            containerWidth - popupWidth - padding
        );

        const maxTop = Math.max(
            padding,
            containerHeight - popupHeight - padding
        );

        const left = Math.max(
            padding,
            Math.min(x - popupWidth / 2, maxLeft)
        );

        const top = Math.max(
            padding,
            Math.min(y - popupHeight / 2, maxTop)
        );

        popup.style.left = `${left}px`;
        popup.style.top = `${top}px`;

    }, [x, y, containerWidth, containerHeight]);

    return (
        <div
            ref={popupRef}
            className={`div_column ${styles.containerSIP}`}
            role="dialog"
            aria-modal="false"
            aria-label={title}
        >

            {/* POPUP HEADER */}

            <div className={`div_row ${styles.headerSIP}`}>

                <div className="div_column">

                    <h3>{title}</h3>

                    {subtitle && (
                        <h4>{subtitle}</h4>
                    )}

                </div>

                <button
                    className={styles.closeButton}
                    onClick={onClose}
                    aria-label="Close popup"
                >
                    ×
                </button>

            </div>

            {/* POPUP DESCRIPTION */}

            <div className={styles.contentSIP}>
                <p>{description}</p>
            </div>

        </div>
    );
}
