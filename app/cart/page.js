import Link from "next/link";

export const metadata = {
    title: "Giỏ hàng | Pets Global"
};

export default function CartPage() {
    return (
        <main>
            <h1>Giỏ hàng</h1>
            <p className="muted">Giỏ hàng hiện đang trống.</p>
            <Link className="button" href="/checkout">
                Tiếp tục thanh toán
            </Link>
        </main>
    );
}
