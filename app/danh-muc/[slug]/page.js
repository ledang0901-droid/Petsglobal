import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategoryBySlug, getCategories } from "@/lib/data/categories";
import { getProducts } from "@/lib/data/products";
import CategoryProductGrid from "./CategoryProductGrid";
import { getCategoryImage } from "../../components/categoryImages";

export const revalidate = 0;

export async function generateStaticParams() {
    const categories = await getCategories();
    return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }) {
    const category = await getCategoryBySlug(params.slug);

    if (!category) {
        return { title: "Danh mục | Pets Global" };
    }

    return {
        title: `${category.name} | Pets Global`,
        description: category.description || "Danh mục sản phẩm Pets Global"
    };
}

export default async function CategoryPage({ params }) {
    const category = await getCategoryBySlug(params.slug);

    if (!category) {
        notFound();
    }

    const [products, categories] = await Promise.all([
        getProducts({ categoryId: category.id }),
        getCategories()
    ]);

    return (
        <main>
            <section className="hero">
                <div className="hero-grid">
                    <div>
                        <span className="badge">Danh mục</span>
                        <h1>{category.name}</h1>
                        <p className="muted">
                            {category.description ||
                                "Khám phá các sản phẩm nổi bật trong danh mục này."}
                        </p>
                        <div>
                            <Link className="button" href="/search">
                                Xem tất cả sản phẩm
                            </Link>
                            <Link className="button secondary" href="/danh-muc">
                                Xem danh mục khác
                            </Link>
                        </div>
                    </div>
                    <div className="hero-visual">
                        {getCategoryImage(category) ? (
                            <img
                                src={getCategoryImage(category)}
                                alt={category.name}
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    borderRadius: "16px"
                                }}
                            />
                        ) : (
                            <div>
                                <p className="tag">PETS GLOBAL</p>
                                <p>Danh mục {category.name} đang được cập nhật hình ảnh.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
            <section className="section">
                <details className="category-mobile-toggle">
                    <summary>Danh mục sản phẩm</summary>
                    <div className="category-sidebar-links">
                        {categories.map((item) => (
                            <Link
                                key={item.id}
                                href={`/danh-muc/${item.slug}`}
                                className={`category-sidebar-link ${item.slug === category.slug ? "active" : ""
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                </details>

                <div className="category-layout">
                    <aside className="category-sidebar">
                        <h2 className="section-title" style={{ marginTop: 0 }}>
                            Danh mục
                        </h2>
                        <div className="category-sidebar-links">
                            {categories.map((item) => (
                                <Link
                                    key={item.id}
                                    href={`/danh-muc/${item.slug}`}
                                    className={`category-sidebar-link ${item.slug === category.slug ? "active" : ""
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </aside>

                    <div className="category-content">
                        <h2 className="section-title" style={{ marginTop: 0 }}>
                            Sản phẩm trong danh mục
                        </h2>
                        <CategoryProductGrid
                            products={products}
                            categoryName={category.name}
                        />
                    </div>
                </div>
            </section>
        </main>
    );
}
