import Link from "next/link";
import USPSection from "./components/USPSection";
import CategorySection from "./components/CategorySection";
import FeaturedCarousel from "./components/FeaturedCarousel";
import PolicyFaqSection from "./components/PolicyFaqSection";
import { getCategories } from "@/lib/data/categories";
import { getProducts } from "@/lib/data/products";

export const revalidate = 0;

export default async function HomePage() {
    const [categories, products] = await Promise.all([
        getCategories(),
        getProducts({ limit: 8 })
    ]);
    return (
        <main>
            <section className="hero">
                <div className="hero-grid">
                    <div>
                        <span className="badge">PETS GLOBAL</span>
                        <h1 className="hero-title">
                            Thức ăn &amp; dinh dưỡng chuẩn cho thú cưng
                        </h1>
                        <p className="muted hero-text">
                            PETS GLOBAL – nguồn hàng ổn định cho gia đình &amp; kinh doanh,
                            có tư vấn dinh dưỡng và chính sách đổi trả minh bạch.
                        </p>
                        <div className="hero-actions">
                            <Link className="button" href="/search">
                                Xem sản phẩm
                            </Link>
                            <a className="button secondary" href="tel:0762234135">
                                Gọi tư vấn
                            </a>
                        </div>
                    </div>
                    <div className="hero-visual">
                        <div>
                            <p className="tag">Hero image placeholder</p>
                            <p>
                                Hình hạt thức ăn thú cưng + chó mèo (tone xanh sạch).
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <USPSection />

            <section className="section">
                <div className="card dealer-card">
                    <div className="dealer-content">
                        <span className="badge dealer-badge">Ưu đãi dành cho đại lý</span>
                        <h2 className="section-title" style={{ marginTop: 0 }}>
                            Chiết khấu tốt cho đơn sỉ &amp; đối tác phân phối
                        </h2>
                        <p className="muted">
                            Liên hệ để nhận bảng giá sỉ, hỗ trợ vận chuyển và chính sách đổi
                            trả linh hoạt, hỗ trợ phần mềm bán hàng, quản lý khách hàng...
                        </p>
                        <div className="dealer-actions">
                            <a className="button" href="tel:0762234135">
                                <span className="button-icon" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M3 12l2-2 4 4 7-7 4 4-9 9z" />
                                    </svg>
                                </span>
                                Đăng ký Đại lý
                            </a>
                            <a
                                className="button secondary"
                                href="https://zalo.me/0762234135"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <span className="button-icon" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M4 6h16v9a3 3 0 01-3 3H9l-4 3v-3H7a3 3 0 01-3-3V6z" />
                                        <path d="M8 10h8M8 13h6" />
                                    </svg>
                                </span>
                                Nhắn Zalo
                            </a>
                            <a
                                className="button ghost"
                                href="https://www.facebook.com/petsglobal.vn"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <span className="button-icon" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M14 8h3V6.5c0-1 .6-1.5 1.6-1.5H20V3h-2.4C15 3 14 4.6 14 6.5V8h-2v2h2v7h2v-7h2l.4-2H16V8z" />
                                    </svg>
                                </span>
                                Fanpage
                            </a>
                        </div>
                    </div>
                    <div className="dealer-visual">
                        <div className="dealer-media" aria-hidden="true" />
                    </div>
                </div>
            </section>

            <CategorySection categories={categories} />

            <section className="section">
                <h2 className="section-title">Sản phẩm nổi bật</h2>
                <FeaturedCarousel products={products} />
            </section>

            <section className="section">
                <h2 className="section-title">Khách hàng nói gì</h2>
                <div className="testimonial-scroll">
                    <div className="testimonial-grid">
                        <article className="testimonial-card">
                            <div className="testimonial-header">
                                <div className="testimonial-avatar" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 6c1.7 0 3 1.3 3 3s-1.3 3-3 3-3-1.3-3-3 1.3-3 3-3z" />
                                        <path d="M7 20c0-2.5 2.2-4.5 5-4.5s5 2 5 4.5" />
                                        <path d="M6 9.5c.8 0 1.5-.7 1.5-1.5S6.8 6.5 6 6.5 4.5 7.2 4.5 8 5.2 9.5 6 9.5z" />
                                        <path d="M18 9.5c.8 0 1.5-.7 1.5-1.5S18.8 6.5 18 6.5 16.5 7.2 16.5 8 17.2 9.5 18 9.5z" />
                                    </svg>
                                </div>
                                <div className="testimonial-meta">
                                    <span className="testimonial-name">Chị Hương</span>
                                    <span className="testimonial-role">Shop thú cưng Q1</span>
                                </div>
                            </div>
                            <p className="testimonial-quote">
                                “Hàng đều, dễ tư vấn cho khách. Chính sách đổi trả rõ ràng.”
                            </p>
                        </article>
                        <article className="testimonial-card">
                            <div className="testimonial-header">
                                <div className="testimonial-avatar" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 6c1.7 0 3 1.3 3 3s-1.3 3-3 3-3-1.3-3-3 1.3-3 3-3z" />
                                        <path d="M7 20c0-2.5 2.2-4.5 5-4.5s5 2 5 4.5" />
                                        <path d="M6 9.5c.8 0 1.5-.7 1.5-1.5S6.8 6.5 6 6.5 4.5 7.2 4.5 8 5.2 9.5 6 9.5z" />
                                        <path d="M18 9.5c.8 0 1.5-.7 1.5-1.5S18.8 6.5 18 6.5 16.5 7.2 16.5 8 17.2 9.5 18 9.5z" />
                                    </svg>
                                </div>
                                <div className="testimonial-meta">
                                    <span className="testimonial-name">Anh Minh</span>
                                    <span className="testimonial-role">Đại lý online</span>
                                </div>
                            </div>
                            <p className="testimonial-quote">
                                “Sản phẩm ổn định, giao nhanh. Rất phù hợp bán kèm.”
                            </p>
                        </article>
                        <article className="testimonial-card">
                            <div className="testimonial-header">
                                <div className="testimonial-avatar" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 6c1.7 0 3 1.3 3 3s-1.3 3-3 3-3-1.3-3-3 1.3-3 3-3z" />
                                        <path d="M7 20c0-2.5 2.2-4.5 5-4.5s5 2 5 4.5" />
                                        <path d="M6 9.5c.8 0 1.5-.7 1.5-1.5S6.8 6.5 6 6.5 4.5 7.2 4.5 8 5.2 9.5 6 9.5z" />
                                        <path d="M18 9.5c.8 0 1.5-.7 1.5-1.5S18.8 6.5 18 6.5 16.5 7.2 16.5 8 17.2 9.5 18 9.5z" />
                                    </svg>
                                </div>
                                <div className="testimonial-meta">
                                    <span className="testimonial-name">Chị Lan</span>
                                    <span className="testimonial-role">Cửa hàng thú cưng</span>
                                </div>
                            </div>
                            <p className="testimonial-quote">
                                “Tư vấn dinh dưỡng kỹ, khách quay lại mua nhiều.”
                            </p>
                        </article>
                    </div>
                </div>
            </section>

            <PolicyFaqSection
                policies={[
                    {
                        title: "Giao hàng",
                        description: "Nội thành nhanh, hỗ trợ toàn quốc.",
                        href: "/shipping-policy",
                        icon: "M3 7h11v8H3z M14 9h4l3 3v3h-7z M7 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"
                    },
                    {
                        title: "Đổi trả",
                        description: "Linh hoạt khi sản phẩm lỗi.",
                        href: "/refund-policy",
                        icon: "M7 7h10v10H7z M7 12h10M12 7l-3 3 3 3"
                    },
                    {
                        title: "Thanh toán",
                        description: "Chuyển khoản, COD thỏa thuận.",
                        href: "/payment-policy",
                        icon: "M4 7h16v10H4z M4 10h16"
                    }
                ]}
                faqs={[
                    {
                        question: "PETS GLOBAL có giao hàng toàn quốc không?",
                        answer: "Có. PETS GLOBAL hỗ trợ giao nội thành nhanh và gửi toàn quốc theo thỏa thuận."
                    },
                    {
                        question: "Chính sách đổi trả áp dụng thế nào?",
                        answer: "Đổi trả linh hoạt khi sản phẩm lỗi hoặc sai quy cách, hỗ trợ xử lý nhanh."
                    },
                    {
                        question: "Đại lý nhận được hỗ trợ gì?",
                        answer: "Có bảng giá sỉ, hỗ trợ vận chuyển và tư vấn bán hàng theo từng nhóm sản phẩm."
                    },
                    {
                        question: "PETS GLOBAL có tư vấn dinh dưỡng không?",
                        answer: "Có. Đội ngũ tư vấn hỗ trợ chọn sản phẩm phù hợp cho từng loại thú cưng."
                    },
                    {
                        question: "Thời gian giao hàng thường mất bao lâu?",
                        answer: "Nội thành giao nhanh trong ngày; ngoại tỉnh tùy tuyến vận chuyển."
                    },
                    {
                        question: "Có thể đặt hàng số lượng lớn không?",
                        answer: "Có. PETS GLOBAL hỗ trợ đơn sỉ và đối tác phân phối với chiết khấu tốt."
                    }
                ]}
            />

        </main>
    );
}
