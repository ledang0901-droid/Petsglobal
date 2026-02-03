import { supabaseServer } from "../supabase/server";

export async function getPolicies() {
    const { data, error } = await supabaseServer
        .from("policies")
        .select("id,type,content")
        .order("type", { ascending: true });

    if (error) {
        throw new Error(error.message);
    }

    return data ?? [];
}

export async function getPolicyByType(type) {
    const { data, error } = await supabaseServer
        .from("policies")
        .select("id,type,content")
        .eq("type", type)
        .maybeSingle();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}
