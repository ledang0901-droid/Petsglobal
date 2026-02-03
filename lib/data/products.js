import { supabaseServer } from "../supabase/server";

export async function getProducts({ limit, categoryId } = {}) {
    let query = supabaseServer
        .from("products")
        .select(
            "id,slug,name,price,category_id,gallery,benefits,description,nutrition,usage,seo,status,created_at,categories(name,slug)"
        )
        .order("created_at", { ascending: false });

    if (categoryId) {
        query = query.eq("category_id", categoryId);
    }

    if (limit) {
        query = query.limit(limit);
    }

    const { data, error } = await query;

    if (error) {
        throw new Error(error.message);
    }

    return data ?? [];
}

export async function getProductBySlug(slug) {
    const { data, error } = await supabaseServer
        .from("products")
        .select(
            "id,slug,name,price,category_id,gallery,benefits,description,nutrition,usage,seo,status,created_at,categories(name,slug)"
        )
        .eq("slug", slug)
        .maybeSingle();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}
