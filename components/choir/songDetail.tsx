"use client";

import { useState } from "react";
import Image from "next/image";
import brickWall from "@/public/brickWall.png";
import styles from "./songDetail.module.css";
import { formatDate, getYouTubeId } from "./choirUtils";
import type { ChoirSong } from "./choirUtils";

function ImageCarousel({ images, label }: { images: string[]; label: string }) {
    const [index, setIndex] = useState(0);

    if (images.length === 0) return null;

    const prev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
    const next = () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

    return (
        <div>
            <div className={styles.viewport}>
                <div className={styles.track} style={{ transform: `translateX(-${index * 100}%)` }}>
                    {images.map((src, i) => (
                        <div key={i} className={styles.slide}>
                            <Image
                                src={src.trim()}
                                alt={`${label} photo ${i + 1}`}
                                fill
                                sizes="70vw"
                                className={styles.slideImg}
                            />
                        </div>
                    ))}
                </div>

                {images.length > 1 && (
                    <>
                        <button type="button" className={`${styles.nav} ${styles.prev}`} onClick={prev} aria-label="Previous photo">
                            &#10094;
                        </button>
                        <button type="button" className={`${styles.nav} ${styles.next}`} onClick={next} aria-label="Next photo">
                            &#10095;
                        </button>
                    </>
                )}
            </div>

            <p className={styles.counter}>
                {index + 1} / {images.length}
            </p>
        </div>
    );
}

export default function SongDetail({ song }: { song: ChoirSong }) {
    const videoId = getYouTubeId(song.video_url);

    return (
        <article className={styles.detail}>
            <header className={styles.header}>
                <Image src={brickWall} alt="" aria-hidden="true" className={styles.brick} width={300} height={200} />

                <p className={styles.topic}>{song.service_topic}</p>
                <h1 className={styles.title}>{song.song_name}</h1>
                <p className={styles.composer}>by {song.song_composer}</p>

                <div className={styles.metaRow}>
                    <span className={styles.pill}>{song.occasion}</span>
                    <span className={styles.pill}>{formatDate(song.date)}</span>
                </div>
            </header>

            <p className={styles.description}>{song.song_description}</p>

            <div className={styles.videoWrap}>
                {videoId ? (
                    <iframe
                        src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
                        title={`${song.song_name} video`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />
                ) : (
                    <p className={styles.unavailable}>This video is unavailable.</p>
                )}
            </div>

            <section className={styles.lyricsSection}>
                <h2 className={styles.sectionTitle}>Lyrics</h2>
                <div className={styles.lyrics}>{song.song_lyrics}</div>
            </section>

            {song.image.length > 0 && (
                <section className={styles.photosSection}>
                    <ImageCarousel images={song.image} label={song.song_name} />
                </section>
            )}
        </article>
    );
}