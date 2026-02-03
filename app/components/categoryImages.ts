type CategoryLike = {
    slug: string;
    image_url?: string | null;
};

export const CATEGORY_IMAGE_FALLBACKS: Record<string, string> = {
    "thuc-an-cho": "/categories/thuc-an-cho.svg",
    "thuc-an-meo": "/categories/thuc-an-meo.svg",
    "thuc-an-ca": "/categories/thuc-an-ca.svg",
    "cham-soc-bo-sung": "/categories/cham-soc-bo-sung.svg"
};

export const getCategoryImage = (category: CategoryLike) => {
    if (category.image_url) {
        return category.image_url;
    }
    return CATEGORY_IMAGE_FALLBACKS[category.slug] || null;
};
