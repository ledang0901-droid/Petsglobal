import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/lib/products";
import ProductGallery from "./ProductGallery";
import ProductShare from "./ProductShare";

export const dynamicParams = false;

export function generateStaticParams() {
    return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }) {
    const product = getProductBySlug(params.slug);

    if (!product) {
        return { title: "Sản phẩm | Pets Global" };
    }

    const siteUrl = "https://petsglobal.vn";
    const canonical = `${siteUrl}/products/${product.slug}`;

    return {
        title: `${product.name} | Pets Global`,
        description: product.description,
        alternates: {
            canonical
        }
    };
}

export default function ProductDetailPage({ params }) {
    const product = getProductBySlug(params.slug);

    if (!product) {
        notFound();
    }

    const relatedProducts = products.filter(
        (item) => item.petType === product.petType && item.slug !== product.slug
    );

    const categorySlugMap = {
        "Thức ăn cho chó": "cho",
        "Thức ăn cho mèo": "meo",
        "Thức ăn cho cá": "ca",
        "Chăm sóc & bổ sung": "cham-soc-bo-sung"
    };

    const categorySlug = categorySlugMap[product.category] ?? "cham-soc-bo-sung";

    const siteUrl = "https://petsglobal.vn";
    const productUrl = `${siteUrl}/products/${product.slug}`;
    const categoryUrl = `${siteUrl}/danh-muc/${categorySlug}`;

    const productSchema = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.description,
        image: product.images?.map((image) => `${siteUrl}${image.src}`) ?? [],
        brand: {
            "@type": "Brand",
            name: "PETS GLOBAL"
        },
        sku: product.id,
        category: product.category,
        offers: {
            "@type": "Offer",
            url: productUrl,
            priceCurrency: "VND",
            price: product.price,
            availability:
                product.inventory > 0
                    ? "https://schema.org/InStock"
                    : "https://schema.org/OutOfStock",
            itemCondition: "https://schema.org/NewCondition"
        }
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                position: 1,
                name: "Trang chủ",
                item: siteUrl
            },
            {
                "@type": "ListItem",
                position: 2,
                name: product.category,
                item: categoryUrl
            },
            {
                "@type": "ListItem",
                position: 3,
                name: product.name,
                item: productUrl
            }
        ]
    };

    return (
        <main className="product-page">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <nav className="breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Trang chủ</Link>
                <span aria-hidden="true">/</span>
                <Link href={`/danh-muc/${categorySlug}`}>{product.category}</Link>
                <span aria-hidden="true">/</span>
                <span>{product.name}</span>
            </nav>

            <section className="product-layout">
                <ProductGallery images={product.images} productName={product.name} />

                <div className="product-info">
                    <div className="product-meta">
                        <span className="badge">{product.category}</span>
                        <span className="product-stock">
                            {product.inventory > 0 ? "Còn hàng" : "Hết hàng"}
                        </span>
                    </div>
                    <h1>{product.name}</h1>
                    <p className="muted product-description">{product.description}</p>

                    <div className="product-specs">
                        <div>
                            <span className="product-label">Loại pet</span>
                            <strong>{product.petType}</strong>
                        </div>
                        <div>
                            <span className="product-label">Quy cách</span>
                            <strong>{product.weight}</strong>
                        </div>
                        <div>
                            <span className="product-label">Danh mục</span>
                            <strong>{product.category}</strong>
                        </div>
                    </div>

                    <div className="product-price">
                        {new Intl.NumberFormat("vi-VN", {
                            style: "currency",
                            currency: "VND"
                        }).format(product.price)}
                    </div>

                    <div className="product-cta">
                        <Link className="button" href="/cart">
                            Thêm vào giỏ (MVP)
                        </Link>
                        <a className="button secondary" href="tel:0762234135">
                            Liên hệ tư vấn
                        </a>
                        <p className="product-hotline">
                            Hotline: <a href="tel:0762234135">0762 234 135</a>
                        </p>
                        <ProductShare productUrl={productUrl} productName={product.name} />
                    </div>
                </div>
            </section>

            <section className="section">
                <h2 className="section-title">Lợi ích nổi bật</h2>
                <ul className="product-usp">
                    {product.usp.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </section>

            <section className="section">
                <h2 className="section-title">Mô tả chi tiết</h2>
                <div className="product-detail-grid">
                    <div>
                        <h3>Tổng quan</h3>
                        <p className="muted">{product.overview}</p>
                    </div>
                    <div>
                        <h3>Đối tượng sử dụng</h3>
                        <p className="muted">{product.audience}</p>
                    </div>
                    <div>
                        <h3>Mục đích sử dụng</h3>
                        <p className="muted">{product.purpose}</p>
                    </div>
                </div>
            </section>

            <section className="section">
                <h2 className="section-title">Thành phần & dinh dưỡng</h2>
                <div className="product-detail-grid">
                    <div>
                        <h3>Thành phần chính</h3>
                        <ul className="product-list">
                            {product.ingredients.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3>Thông tin dinh dưỡng</h3>
                        <div className="product-nutrition">
                            {product.nutrition.map((item) => (
                                <div key={item.label}>
                                    <span>{item.label}</span>
                                    <strong>{item.value}</strong>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="section">
                <h2 className="section-title">Hướng dẫn sử dụng</h2>
                <div className="product-detail-grid">
                    <div>
                        <h3>Cách dùng</h3>
                        <ul className="product-list">
                            {product.usage.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3>Lượng dùng tham khảo</h3>
                        <ul className="product-list">
                            {product.dosage.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3>Bảo quản</h3>
                        <ul className="product-list">
                            {product.storage.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="section">
                <h2 className="section-title">Chính sách liên quan</h2>
                <div className="product-policies">
                    <div>
                        <h3>Giao hàng</h3>
                        <p className="muted">Giao nhanh nội thành, hỗ trợ gửi toàn quốc.</p>
                    </div>
                    <div>
                        <h3>Đổi trả</h3>
                        <p className="muted">Đổi trả linh hoạt nếu sản phẩm lỗi hoặc sai mẫu.</p>
                    </div>
                    <Link className="button ghost" href="/policies">
                        Xem chính sách chi tiết
                    </Link>
                </div>
            </section>

            {product.faqs?.length > 0 && (
                <section className="section">
                    <h2 className="section-title">Hỏi đáp nhanh</h2>
                    <div className="product-faq">
                        {product.faqs.map((item) => (
                            <div key={item.question} className="product-faq-item">
                                <h3>{item.question}</h3>
                                <p className="muted">{item.answer}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            <section className="section">
                <h2 className="section-title">Sản phẩm liên quan</h2>
                {relatedProducts.length === 0 ? (
                    <p className="muted">Đang cập nhật sản phẩm liên quan.</p>
                ) : (
                    <div className="grid">
                        {relatedProducts.slice(0, 4).map((item) => (
                            <div key={item.id} className="card">
                                <span className="badge">{item.category}</span>
                                <h3 className="card-title">{item.name}</h3>
                                <p className="muted">{item.description}</p>
                                <p>
                                    {new Intl.NumberFormat("vi-VN", {
                                        style: "currency",
                                        currency: "VND"
                                    }).format(item.price)}
                                </p>
                                <Link className="button" href={`/products/${item.slug}`}>
                                    Xem chi tiết
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            <div className="product-cta-bar">
                <div>
                    <strong>{product.name}</strong>
                    <span>
                        {new Intl.NumberFormat("vi-VN", {
                            style: "currency",
                            currency: "VND"
                        }).format(product.price)}
                    </span>
                </div>
                <div>
                    <Link className="button" href="/cart">
                        Thêm vào giỏ
                    </Link>
                    <a className="button secondary" href="tel:0762234135">
                        Gọi tư vấn
                    </a>
                </div>
            </div>
        </main>
    );
}
