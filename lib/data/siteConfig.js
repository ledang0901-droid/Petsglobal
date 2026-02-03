import { supabaseServer } from "../supabase/server";

export async function getSiteConfig() {
    const { data, error } = await supabaseServer
        .from("site_config")
        .select(
            "brand_name,logo,slogan,tagline,primary_color,secondary_color,hotline,email,address,social_links"
        )
        .limit(1)
        .maybeSingle();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}
