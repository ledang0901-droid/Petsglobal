import { supabaseServer } from "../supabase/server";

export async function getCategories() {
    const { data, error } = await supabaseServer
        .from("categories")
        .select("id,slug,name,description,image_url,seo")
        .order("sort_order", { ascending: true, nullsFirst: false })
        .order("name", { ascending: true });

    if (error) {
        throw new Error(error.message);
    }

    return data ?? [];
}

export async function getCategoryBySlug(slug) {
    const { data, error } = await supabaseServer
        .from("categories")
        .select("id,slug,name,description,image_url,seo")
        .eq("slug", slug)
        .maybeSingle();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

export async function getCategoryById(id) {
    const { data, error } = await supabaseServer
        .from("categories")
        .select("id,slug,name,description,image_url,seo")
        .eq("id", id)
        .maybeSingle();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}
