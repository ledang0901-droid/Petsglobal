import { notFound, redirect } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
    return [
        { slug: "dog" },
        { slug: "cat" },
        { slug: "fish" },
        { slug: "supplements" }
    ];
}

export default function LegacyCategoryPage({ params }) {
    const legacyMap = {
        dog: "cho",
        cat: "meo",
        fish: "ca",
        supplements: "cham-soc-bo-sung"
    };

    const target = legacyMap[params.slug];

    if (!target) {
        notFound();
    }

    redirect(`/danh-muc/${target}`);
}
