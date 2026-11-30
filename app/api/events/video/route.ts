import { supabase } from "@/lib/supabase";

export async function GET() {
    const { data, error } = await supabase
        .from("events_videoTable")
        .select("video")
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

    if (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json({ video: data?.video ?? [] });
}