import Link from "next/link";

export const metadata = {
    title: "Chính sách | Pets Global",
    description: "Thông tin giao hàng, đổi trả và hỗ trợ khách hàng."
};

export default function PoliciesPage() {
    return (
        <main>
            <section className="hero">
                <span className="badge">Chính sách</span>
                <h1>Giao hàng & Đổi trả</h1>
                <p className="muted">
                    Thông tin ngắn gọn để khách hàng nắm nhanh trước khi đặt hàng.
                </p>
                <div>
                    <Link className="button" href="/">
                        Về trang chủ
                    </Link>
                </div>
            </section>

            <section className="section">
                <h2 className="section-title">Chính sách giao hàng</h2>
                <ul className="product-list">
                    <li>Giao nhanh nội thành 1–2 ngày làm việc.</li>
                    <li>Hỗ trợ gửi toàn quốc theo đơn vị vận chuyển uy tín.</li>
                    <li>Kiểm tra hàng trước khi nhận.</li>
                </ul>
            </section>

            <section className="section">
                <h2 className="section-title">Chính sách đổi trả</h2>
                <ul className="product-list">
                    <li>Đổi trả trong 3–7 ngày nếu sản phẩm lỗi do nhà sản xuất.</li>
                    <li>Giữ nguyên bao bì, tem nhãn và hóa đơn mua hàng.</li>
                    <li>Liên hệ hotline 0762 234 135 để được hỗ trợ.</li>
                </ul>
            </section>
        </main>
    );
}
