import styles from "./songCard.module.css";
import { formatDate } from "./choirUtils";
import type { ChoirSong } from "./choirUtils";

type SongCardProps = {
    song: ChoirSong;
    selected: boolean;
    onSelect: () => void;
};

export default function SongCard({ song, selected, onSelect }: SongCardProps) {
    return (
        <button
            type="button"
            className={`${styles.card} ${selected ? styles.selected : ""}`}
            aria-pressed={selected}
            onClick={onSelect}
        >
            <span className={styles.topic}>{song.service_topic}</span>
            <span className={styles.name}>{song.song_name}</span>
            <span className={styles.meta}>
                {song.occasion} · {formatDate(song.date)}
            </span>
        </button>
    );
}