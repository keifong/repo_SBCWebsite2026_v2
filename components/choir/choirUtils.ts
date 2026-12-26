export type ChoirSong = {
    id: number;
    service_topic: string;
    occasion: string;
    date: string;            // "YYYY-MM-DD"
    song_name: string;
    song_composer: string;
    song_description: string;
    song_lyrics: string;
    video_url: string;
    image: string[];
};

// "2026-12-20" -> "20 Dec 2026"
export const formatDate = (iso: string) => {
    const d = new Date(`${iso}T00:00:00`);
    return Number.isNaN(d.getTime())
        ? iso
        : d.toLocaleDateString("en-SG", { day: "numeric", month: "short", year: "numeric" });
};

// everything a person might type to find a date: "2026", "dec", "december 2026", "20/12/2026"
export const dateSearchText = (iso: string) => {
    const d = new Date(`${iso}T00:00:00`);
    if (Number.isNaN(d.getTime())) return iso;

    const long = d.toLocaleDateString("en-SG", { day: "numeric", month: "long", year: "numeric" });
    const dmy = iso.split("-").reverse().join("/");   // 20/12/2026
    return `${iso} ${formatDate(iso)} ${long} ${dmy}`;
};

export function getYouTubeId(url: string): string | null {
    try {
        const u = new URL(url.trim());

        if (u.hostname === "youtu.be") return u.pathname.slice(1) || null;

        if (u.hostname.endsWith("youtube.com") || u.hostname.endsWith("youtube-nocookie.com")) {
            if (u.pathname === "/watch") return u.searchParams.get("v");
            const match = u.pathname.match(/^\/(embed|shorts|live)\/([\w-]{11})/);
            if (match) return match[2];
        }
    } catch {
        // not a valid URL
    }
    return null;
}