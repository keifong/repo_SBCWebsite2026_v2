import SongCard from "./songCard";
import styles from "./choirControls.module.css";
import type { ChoirSong } from "./choirUtils";

type ChoirControlsProps = {
    songs: ChoirSong[];                       // already filtered
    selectedId: number | null;
    onSelect: (id: number) => void;
    search: string;
    onSearch: (value: string) => void;
    occasions: string[];
    occasion: string | null;
    onOccasion: (value: string | null) => void;
};

export default function ChoirControls({
    songs,
    selectedId,
    onSelect,
    search,
    onSearch,
    occasions,
    occasion,
    onOccasion,
}: ChoirControlsProps) {
    return (
        <div className={styles.panel}>
            <div className={styles.top}>
                <h1 className={styles.heading}>Choir</h1>
                <p className={styles.about}>
                  Using our gifts of music to glorify God and edify His people. May our song offerings be pleasing to the Lord.
              </p>

                <input
                    type="search"
                    className={styles.search}
                    placeholder="Search songs, composers, topics, dates"
                    aria-label="Search songs"
                    value={search}
                    onChange={(e) => onSearch(e.target.value)}
                />

                <div>
                  <label htmlFor="occasion-filter" className={styles.filterLabel}>
                      Occasion
                  </label>

                  <select
                      id="occasion-filter"
                      className={styles.select_occasion}
                      value={occasion ?? ""}
                      onChange={(e) => onOccasion(e.target.value || null)}
                  >
                      <option value="">All occasions</option>
                      {occasions.map((o) => (
                          <option key={o} value={o}>
                              {o}
                          </option>
                      ))}
                  </select>
              </div>
            </div>

            <div className={styles.list}>
                {songs.length === 0 ? (
                    <p className={styles.empty}>No songs match your search.</p>
                ) : (
                    songs.map((song) => (
                        <SongCard
                            key={song.id}
                            song={song}
                            selected={song.id === selectedId}
                            onSelect={() => onSelect(song.id)}
                        />
                    ))
                )}
            </div>
        </div>
    );
}