import Link from "next/link";
import { getCategories } from "@/lib/data/categories";
import { getCategoryImage } from "../components/categoryImages";

export const metadata = {
    title: "Tất cả danh mục sản phẩm | Pets Global",
    description: "Tất cả danh mục sản phẩm Pets Global"
};

export const revalidate = 0;

export default async function CategoryIndexPage() {
    const categories = await getCategories();

    return (
        <main>
            <section className="hero">
                <div className="hero-grid">
                    <div>
                        <span className="badge">Danh mục</span>
                        <h1>Tất cả danh mục sản phẩm</h1>
                        <p className="muted">
                            Khám phá các danh mục nổi bật của PETS GLOBAL để tìm sản
                            phẩm phù hợp cho thú cưng.
                        </p>
                        <div>
                            <Link className="button" href="/search">
                                Xem toàn bộ sản phẩm
                            </Link>
                            <Link className="button secondary" href="/">
                                Về trang chủ
                            </Link>
                        </div>
                    </div>
                    <div className="hero-visual">
                        <div>
                            <p className="tag">PETS GLOBAL</p>
                            <p>Cập nhật danh mục mới mỗi tuần.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section">
                <h2 className="section-title">Chọn danh mục</h2>
                {categories.length === 0 ? (
                    <p className="muted">Chưa có danh mục nào.</p>
                ) : (
                    <div className="category-grid">
                        {categories.map((category) => (
                            <Link
                                key={category.id}
                                className="category-card"
                                href={`/danh-muc/${category.slug}`}
                            >
                                {getCategoryImage(category) ? (
                                    <img
                                        src={getCategoryImage(category)}
                                        alt={category.name}
                                        className="category-image"
                                    />
                                ) : (
                                    <div
                                        style={{
                                            width: "100%",
                                            height: "140px",
                                            borderRadius: "12px",
                                            border: "1px dashed var(--border)",
                                            background: "var(--neutral-50)",
                                            display: "grid",
                                            placeItems: "center",
                                            color: "var(--muted)",
                                            fontSize: "13px"
                                        }}
                                    >
                                        Ảnh danh mục
                                    </div>
                                )}
                                <div className="category-title">{category.name}</div>
                                <p className="category-description">
                                    {category.description ||
                                        "Khám phá sản phẩm phù hợp nhất cho thú cưng."}
                                </p>
                                <span className="category-link">Xem sản phẩm →</span>
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}
