"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import type { EventItem } from "@/app/(main)/events/eventsData";
import { parseDate } from "@/app/(main)/events/parseDate";
import styles from "./eventsProgressBar.module.css";

function calculateProgress(sorted: EventItem[], today: Date): number {
    if (sorted.length === 0) return 0;

    // before the first event
    if (today < parseDate(sorted[0].dateTime)) return 0;

    // on or after the last event
    if (today >= parseDate(sorted[sorted.length - 1].dateTime)) return 100;

    // find which segment today is in
    for (let i = 0; i < sorted.length - 1; i++) {
        const start = parseDate(sorted[i].dateTime);
        const end = parseDate(sorted[i + 1].dateTime);

        if (today >= start && today < end) {
            // exactly on an event node
            if (today.getTime() === start.getTime()) {
                return (i / (sorted.length - 1)) * 100;
            }
            // anywhere between two events = halfway through that segment
            return ((i + 0.5) / (sorted.length - 1)) * 100;
        }
    }
    return 0;
}

function EventsProgressBar({ events }: { events: EventItem[] }) {
    const scrollRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    const sorted = [...events].sort(
        (a, b) => parseDate(a.dateTime).getTime() - parseDate(b.dateTime).getTime()
    );

    const today = new Date();
    today.setHours(0, 0, 0, 0); // compare dates only
    const progress = calculateProgress(sorted, today);

    // on phones the timeline scrolls sideways, so start with today's position in view
    useEffect(() => {
        const scroller = scrollRef.current;
        const track = trackRef.current;

        if (!scroller || !track || window.innerWidth > 768) return;

        const progressPosition =
            track.offsetWidth * (progress / 100);

        const targetScroll =
            progressPosition - scroller.clientWidth / 2;

        scroller.scrollTo({
            left: Math.max(
                0,
                Math.min(
                    targetScroll,
                    scroller.scrollWidth - scroller.clientWidth
                )
            ),
            behavior: "smooth",
        });
    }, [events.length, progress]);


    if (sorted.length === 0) return null;

    return (
        <div ref={scrollRef} className={styles.scroller}>
            <div
                ref={trackRef}
                className={styles.track}
                style={{ "--count": sorted.length } as CSSProperties}
            >
                <div className={styles.line}>
                    <div className={styles.fill} style={{ width: `${progress}%` }} />
                </div>

                {sorted.map((event, index) => (
                    <div
                        key={event.id}
                        className={`${styles.node} ${index % 2 === 0 ? styles.nodeAbove : styles.nodeBelow}`}
                        style={{
                            left: `${sorted.length === 1 ? 0 : (index / (sorted.length - 1)) * 100}%`,
                        }}
                    >
                        <div className={styles.dot} />

                        <div
                            className={`${styles.details} ${
                                parseDate(event.dateTime) <= today ? styles.past : styles.future
                            }`}
                        >
                            <div className={styles.label}>{event.title}</div>
                            <div className={styles.date}>{event.dateTime}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default EventsProgressBar;