import Image from "next/image";
import Link from "next/link";

type FooterIconProps = {
    path: string;
    label: string;
};

const FooterIcon = ({ path, label }: FooterIconProps) => (
    <svg
        aria-hidden="true"
        className="footer-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <title>{label}</title>
        <path d={path} />
    </svg>
);

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Khối 1: Thương hiệu */}
                    <div className="footer-brand footer-section">
                        <Image
                            src="/logo-pets-global.png"
                            alt="PETS GLOBAL logo"
                            width={64}
                            height={64}
                            className="footer-logo"
                            unoptimized
                        />
                        <div className="footer-brand-text">
                            <strong>PETS GLOBAL</strong>
                            <span className="footer-slogan">Food for Pets</span>
                            <span>Công ty TNHH Pets Global Việt Nam</span>
                            <span>
                                Số 44, Đường số 7, Phường Phước Long, TP. Thủ Đức, TP. Hồ Chí
                                Minh, Việt Nam
                            </span>
                        </div>
                    </div>

                    {/* Khối 2: Liên hệ */}
                    <address className="footer-contact footer-section">
                        <p className="footer-heading">Liên hệ</p>
                        <a
                            href="https://petsglobal.vn"
                            aria-label="Website petsglobal.vn"
                            className="footer-link footer-link-item"
                        >
                            <FooterIcon
                                label="Website"
                                path="M10.5 13.5L13.5 10.5M9 7H7a4 4 0 000 8h2m6-8h2a4 4 0 010 8h-2"
                            />
                            https://petsglobal.vn
                        </a>
                        <a
                            href="tel:0762234135"
                            aria-label="Hotline 0762 234 135"
                            className="footer-link footer-hotline footer-link-item"
                        >
                            <FooterIcon
                                label="Hotline"
                                path="M5 4h3l2 5-2 1a12 12 0 006 6l1-2 5 2v3c0 1-1 2-2 2-8.3 0-15-6.7-15-15 0-1 1-2 2-2z"
                            />
                            0762 234 135
                        </a>
                        <a
                            href="mailto:kinhdoanh@petsglobal.vn"
                            aria-label="Email kinhdoanh@petsglobal.vn"
                            className="footer-link footer-link-item"
                        >
                            <FooterIcon
                                label="Email"
                                path="M4 6h16v12H4z M4 7l8 5 8-5"
                            />
                            kinhdoanh@petsglobal.vn
                        </a>
                        <p className="footer-link-item">
                            <FooterIcon
                                label="Facebook"
                                path="M9 8h3V6.5c0-1 .6-1.5 1.6-1.5H15v-2h-2c-2.4 0-4 1.6-4 4V8H7v2h2v7h3v-7h2l.5-2H12V8"
                            />
                            Facebook – PETS GLOBAL
                        </p>
                        <p className="footer-link-item">
                            <FooterIcon
                                label="Zalo"
                                path="M4 6h16v9a3 3 0 01-3 3H9l-4 3v-3H7a3 3 0 01-3-3V6z M8 9h8M8 12h6"
                            />
                            Zalo – PETS GLOBAL
                        </p>
                        <p className="footer-link-item">
                            <FooterIcon
                                label="TikTok"
                                path="M14 5a4 4 0 004 4v2a6 6 0 01-4-1.5V15a4 4 0 11-4-4v2a2 2 0 102 2V5z"
                            />
                            TikTok – PETS GLOBAL
                        </p>
                    </address>

                    {/* Khối 3: Chính sách */}
                    <nav aria-label="Chính sách" className="footer-nav footer-section">
                        <p className="footer-heading">Chính sách</p>
                        <Link
                            aria-label="Chính sách Quyền riêng tư"
                            href="/privacy-policy"
                            className="footer-link footer-link-item"
                        >
                            <FooterIcon
                                label="Privacy"
                                path="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3z"
                            />
                            Chính sách Quyền riêng tư
                        </Link>
                        <Link
                            aria-label="Chính sách Bảo mật"
                            href="/security-policy"
                            className="footer-link footer-link-item"
                        >
                            <FooterIcon
                                label="Security"
                                path="M12 4l6 2v5c0 3.6-2.5 6.6-6 8-3.5-1.4-6-4.4-6-8V6l6-2z"
                            />
                            Chính sách Bảo mật
                        </Link>
                        <Link
                            aria-label="Điều khoản sử dụng"
                            href="/terms"
                            className="footer-link footer-link-item"
                        >
                            <FooterIcon
                                label="Terms"
                                path="M6 4h8l4 4v12H6z M14 4v4h4"
                            />
                            Điều khoản sử dụng
                        </Link>
                        <Link
                            aria-label="Chính sách Thanh toán"
                            href="/payment-policy"
                            className="footer-link footer-link-item"
                        >
                            <FooterIcon
                                label="Payment"
                                path="M4 7h16v10H4z M4 10h16"
                            />
                            Chính sách Thanh toán
                        </Link>
                        <Link
                            aria-label="Chính sách Giao hàng"
                            href="/shipping-policy"
                            className="footer-link footer-link-item"
                        >
                            <FooterIcon
                                label="Shipping"
                                path="M3 7h11v8H3z M14 9h4l3 3v3h-7z M7 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z M18 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"
                            />
                            Chính sách Giao hàng
                        </Link>
                        <Link
                            aria-label="Chính sách Đổi trả"
                            href="/refund-policy"
                            className="footer-link footer-link-item"
                        >
                            <FooterIcon
                                label="Refund"
                                path="M7 7h10v10H7z M7 12h10M12 7l-3 3 3 3"
                            />
                            Chính sách Đổi trả
                        </Link>
                    </nav>

                    {/* Khối 4: Liên kết */}
                    <nav aria-label="Liên kết chính" className="footer-nav footer-section">
                        <p className="footer-heading">Liên kết</p>
                        <Link
                            aria-label="Trang chủ"
                            href="/"
                            className="footer-link footer-link-item"
                        >
                            <FooterIcon label="Trang chủ" path="M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10" />
                            Trang chủ
                        </Link>
                        <Link
                            aria-label="Sản phẩm"
                            href="/products"
                            className="footer-link footer-link-item"
                        >
                            <FooterIcon label="Sản phẩm" path="M4 7h16v10H4z M4 10h16" />
                            Sản phẩm
                        </Link>
                        <Link
                            aria-label="Dinh dưỡng"
                            href="/nutrition"
                            className="footer-link footer-link-item"
                        >
                            <FooterIcon label="Dinh dưỡng" path="M12 4c-4 0-6 3-6 6s2 6 6 10c4-4 6-7 6-10s-2-6-6-6z" />
                            Dinh dưỡng
                        </Link>
                        <Link
                            aria-label="Phân phối"
                            href="/distribution"
                            className="footer-link footer-link-item"
                        >
                            <FooterIcon label="Phân phối" path="M3 7h11v8H3z M14 9h4l3 3v3h-7z" />
                            Phân phối
                        </Link>
                        <Link
                            aria-label="Về PETS GLOBAL"
                            href="/about"
                            className="footer-link footer-link-item"
                        >
                            <FooterIcon label="Giới thiệu" path="M12 8h.01M11 12h2v6h-2z" />
                            Về PETS GLOBAL
                        </Link>
                        <Link
                            aria-label="Liên hệ"
                            href="/contact"
                            className="footer-link footer-link-item"
                        >
                            <FooterIcon label="Liên hệ" path="M4 6h16v12H4z M4 7l8 5 8-5" />
                            Liên hệ
                        </Link>
                    </nav>
                </div>

                {/* Footer bottom */}
                <div className="footer-bottom">
                    © 2026 PETS GLOBAL. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
