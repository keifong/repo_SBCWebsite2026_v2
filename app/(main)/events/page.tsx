"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import styles from "./events.module.css";
// import EventCard from "@/components/events/eventCard";
import dynamic from "next/dynamic";
import EventPopup from "@/components/events/eventPopup";
import EventsProgressBar from "@/components/events/eventsProgressBar";
import { parseDate } from "./parseDate";
import { fellowshipsList, fellowshipMap } from "./eventsData";
import type { EventItem } from "./eventsData";
import brickWall from "@/public/brickWall.png";
import brickOutline from "@/public/brickOutlines.png";

const EventCards = dynamic(() => import("@/components/events/eventCard"), {
  ssr: false, // Skips rendering the cards during the initial server load
  loading: () => <div style={{ minHeight: "400px" }} />, // Keeps page height stable while loading
});

// the only filter tabs that are shown
const FILTER_TABS = ["Adult", "Young Adult", "Youth", "Kidz", "All"];
const visibleFellowships = fellowshipsList.filter((f) => FILTER_TABS.includes(f.name));

function Events() {
    // video 
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [videoLoading, setVideoLoading] = useState(true);
    const [videoError, setVideoError] = useState<string | null>(null);
    // 
    const [popup, setPopup] = useState<EventItem | null>(null);
    const [selFellowship, setSelFellowship] = useState<string | null>(null);
    const [searchText, setSearchText] = useState("");

    const [events, setEvents] = useState<EventItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                setIsLoading(true);
                setError(null);

                const response = await fetch("/api/events");

                if (!response.ok) {
                    throw new Error(`Failed to fetch events: ${response.status}`);
                }

                const data = await response.json();

                const formattedEvents: EventItem[] = data.map((item: any) => ({
                    id: item.id,
                    created_at: item.created_at,
                    title: item.e_Title,
                    dateTime: item.e_DateTime,
                    venue: item.e_Venue,
                    fellowships: item.e_fellowship ?? [],
                    description: item.e_Description,
                    images: [
                        ...(item.coverImage ? [item.coverImage.trim()] : []),
                        ...(item.e_imagesArray ?? []).map((url: string) => url.trim()),
                    ],
                }));

                setEvents(formattedEvents);
            } catch (err) {
                console.error("Failed to fetch events:", err);
                setError("Unable to load events. Please try again later.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchEvents();
    }, []);

    // fetching from events_videoTable
    useEffect(() => {
        const controller = new AbortController();

        const fetchVideo = async () => {
            try {
                setVideoLoading(true);
                setVideoError(null);

                const response = await fetch("/api/events/video", {
                    signal: controller.signal,
                });

                if (!response.ok) {
                    throw new Error(`Failed to fetch video: ${response.status}`);
                }

                const data = await response.json();

                // temp
                console.log("Video URLs:", data.video);

                // Use the first video in the returned array
                if (data.video && data.video.length > 0) {
                    setVideoUrl(data.video[0]);
                } else {
                    setVideoError("No video available.");
                }

            } catch (err) {
                if (err instanceof Error && err.name === "AbortError") {
                    return;
                }

                console.error("Failed to fetch events video:", err);
                setVideoError("Unable to load the events video.");
            } finally {
                if (!controller.signal.aborted) {
                    setVideoLoading(false);
                }
            }
        };

        fetchVideo();

        return () => controller.abort();
    }, []);

    const filteredEvents = [...events]
        .filter((e) => (selFellowship ? e.fellowships.includes(selFellowship) : true))
        .filter((e) => (searchText ? e.title.toLowerCase().includes(searchText.toLowerCase()) : true))
        .sort((a, b) => parseDate(a.dateTime).getTime() - parseDate(b.dateTime).getTime());

    return (
        <div className={styles.events_wrap}>
            <Image src={brickWall} className={styles.bw1_event} alt="Brick wall" width={100} height={100} />
            <Image src={brickWall} className={styles.bw2_event} alt="Brick wall" width={100} height={100} />


            {/* Title + video */}
            <div className={styles.div_eventsTitle}>
                <div className={styles.div_videoBackground}>
                    {videoLoading ? (
                        <div className={styles.video_placeholder}>
                            Loading video...
                        </div>
                    ) : videoError ? (
                        <div className={styles.video_placeholder}>
                            {videoError}
                        </div>
                    ) : videoUrl ? (
                        <video
                            className={styles.video_fullscreen}
                            src={videoUrl}
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="auto"
                        />
                    ) : (
                        <div className={styles.video_placeholder}>
                            No video available.
                        </div>
                    )}
                </div>

                <div className={styles.carousel_texts}>
                    <h1>Events for<br />2026</h1>
                    <p>Disclaimer: This is a tentative skeleton of the events our church will have for this year</p>
                    <p>Subject to addition of events as the year progresses</p>
                    <Image
                        src={brickOutline}
                        className={styles.bo_events}
                        alt="Brick outline"
                        width={100}
                        height={100}
                    />
                </div>
            </div>

            <div id="greenSeperator"></div>

            {/* Timeline */}
            <EventsProgressBar events={events} />

            {/* Filter + search */}
            <div className={`div_row ${styles.div_legends_search}`}>
                <div className="div_column">
                    <h4 className={styles.filterby}>Filter By</h4>

                    <div className={`div_row ${styles.div_fellowbtns}`}>
                        {visibleFellowships.map((fellowship) => {
                            const selected =
                                fellowship.name === "All"
                                    ? selFellowship === null
                                    : selFellowship === fellowshipMap[fellowship.name];

                            return (
                                <button
                                    key={fellowship.name}
                                    type="button"
                                    className={`${styles.fellowship_btn} ${selected ? styles.fellowship_btn_selected : ""}`}
                                    style={{ backgroundColor: fellowship.bgColour }}
                                    onClick={() => {
                                        setSearchText("");
                                        setSelFellowship(
                                            fellowship.name === "All" ? null : fellowshipMap[fellowship.name]
                                        );
                                    }}
                                >
                                    {fellowship.name}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <input
                    placeholder="Search"
                    className={styles.input_search}
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                />
            </div>

            {/* Event cards */}
            {isLoading ? (
                <p>Loading events...</p>
            ) : error ? (
                <p>{error}</p>
            ) : filteredEvents.length === 0 ? (
                <p>No events found.</p>
            ) : (
                <div className={`div_row ${styles.div_eventsListings}`}>
                    {filteredEvents.map((myEvent) => (
                        // <EventCard key={myEvent.id} event={myEvent} onClick={() => setPopup(myEvent)} />
                        <EventCards key={myEvent.id} event={myEvent} onClick={() => setPopup(myEvent)} />
                    ))}
                </div>
            )}

            {popup && <EventPopup event={popup} onClose={() => setPopup(null)} />}
        </div>
    );
}

export default Events;