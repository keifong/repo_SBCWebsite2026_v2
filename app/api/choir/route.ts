import { supabase } from "@/lib/supabase";

export async function GET() {
    const { data, error } = await supabase
        .from("choirTable")
        .select("*")
        .order("date", { ascending: false });   // newest first

    if (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json(data ?? []);
}