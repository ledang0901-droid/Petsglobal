import Link from "next/link";
import { getCategoryImage } from "./categoryImages";

type CategoryItem = {
    id: string;
    name: string;
    slug: string;
    description?: string | null;
    image_url?: string | null;
};

type CategorySectionProps = {
    categories: CategoryItem[];
};

export default function CategorySection({ categories }: CategorySectionProps) {
    return (
        <section className="category-section" aria-labelledby="category-title">
            {/* Tiêu đề section */}
            <header className="category-header">
                <h2 id="category-title" className="section-title">
                    Danh mục chính
                </h2>
            </header>

            {/* Lưới danh mục */}
            <div className="category-grid">
                {categories.map((item) => (
                    <article key={item.id} className="category-card">
                        {getCategoryImage(item) ? (
                            <img
                                src={getCategoryImage(item) as string}
                                alt={item.name}
                                className="category-image"
                            />
                        ) : (
                            <div
                                className="category-icon"
                                aria-label={item.name}
                                role="img"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <title>{item.name}</title>
                                    <path d="M12 4v16M4 12h16" />
                                </svg>
                            </div>
                        )}
                        <h3 className="category-title">{item.name}</h3>
                        <p className="category-description">
                            {item.description ||
                                "Khám phá sản phẩm phù hợp nhất cho thú cưng."}
                        </p>
                        <Link className="category-link" href={`/danh-muc/${item.slug}`}>
                            Xem danh mục
                        </Link>
                    </article>
                ))}
            </div>
        </section>
    );
}
