"use client";

import { useEffect, useMemo, useState } from "react";
import ChoirControls from "@/components/choir/choirControls";
import SongDetail from "@/components/choir/songDetail";
import { dateSearchText, type ChoirSong } from "@/components/choir/choirUtils";
import styles from "./page.module.css";

export default function ChoirPage() {
    const [songs, setSongs] = useState<ChoirSong[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [search, setSearch] = useState("");
    const [occasion, setOccasion] = useState<string | null>(null);
    const [selectedId, setSelectedId] = useState<number | null>(null);

    const [controlsOpen, setControlsOpen] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        fetch("/api/choir", { signal: controller.signal })
            .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
            .then((data: ChoirSong[]) => setSongs(data))
            .catch((err) => {
                if (err?.name !== "AbortError") {
                    console.error(err);
                    setError("Unable to load the choir songs. Please try again later.");
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });

        return () => controller.abort();
    }, []);

    const occasions = useMemo(() => Array.from(new Set(songs.map((s) => s.occasion))), [songs]);

    const filtered = useMemo(() => {
        const terms = search.trim().toLowerCase().split(/\s+/).filter(Boolean);

        return songs
            .filter((s) => (occasion ? s.occasion === occasion : true))
            .filter((s) => {
                if (terms.length === 0) return true;

                const haystack = [s.song_name, s.song_composer, s.service_topic, s.occasion, dateSearchText(s.date)]
                    .join(" ")
                    .toLowerCase();

                return terms.every((t) => haystack.includes(t));   // every word must match
            });
    }, [songs, search, occasion]);

    // if the chosen song is filtered out, fall back to the first result
    const selected = filtered.find((s) => s.id === selectedId) ?? filtered[0] ?? null;


    // while the dropdown is open: lock page scroll, close on Escape, close if the window grows to desktop
    useEffect(() => {
        if (!controlsOpen) return;

        const mq = window.matchMedia("(min-width: 769px)");
        const onResize = () => {
            if (mq.matches) setControlsOpen(false);
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setControlsOpen(false);
        };

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", onKey);
        mq.addEventListener("change", onResize);

        return () => {
            document.body.style.overflow = prevOverflow;
            document.removeEventListener("keydown", onKey);
            mq.removeEventListener("change", onResize);
        };
    }, [controlsOpen]);

    const handleSelect = (id: number) => {
        setSelectedId(id);
        setControlsOpen(false);
        window.scrollTo({ top: 0, behavior: "smooth" });   // show the new song from its start
    };

    return (
        <div className={styles.layout}>
            <button
                type="button"
                className={styles.mobileToggle}
                aria-expanded={controlsOpen}
                aria-controls="choir-controls"
                onClick={() => setControlsOpen((v) => !v)}
            >
                <span>Browse songs</span>
                <span className={`${styles.chevron} ${controlsOpen ? styles.chevronOpen : ""}`} aria-hidden="true">
                    ▾
                </span>
            </button>

            <div
                className={`${styles.backdrop} ${controlsOpen ? styles.backdropOn : ""}`}
                onClick={() => setControlsOpen(false)}
            />

            <aside id="choir-controls" className={`${styles.left} ${controlsOpen ? styles.leftOpen : ""}`}>
                <ChoirControls
                    songs={filtered}
                    selectedId={selected?.id ?? null}
                    onSelect={handleSelect}
                    search={search}
                    onSearch={setSearch}
                    occasions={occasions}
                    occasion={occasion}
                    onOccasion={setOccasion}
                />
            </aside>

            {/* <section className={styles.right}> ... stays exactly as it is */}
            <section className={styles.right}>
                {loading ? (
                    <p className={styles.status}>Loading songs...</p>
                ) : error ? (
                    <p className={styles.status}>{error}</p>
                ) : selected ? (
                    <SongDetail key={selected.id} song={selected} />
                ) : (
                    <p className={styles.status}>
                        {songs.length === 0 ? "No songs have been added yet." : "No songs match your search."}
                    </p>
                )}
            </section>
        </div>
    );
}