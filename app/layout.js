import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata = {
    title: "PETS GLOBAL - Food for Pets",
    description:
        "PETS GLOBAL chuyên cung cấp thức ăn và giải pháp dinh dưỡng cho thú cưng, tập trung vào chất lượng và độ an toàn."
};

export default function RootLayout({ children }) {
    return (
        <html lang="vi">
            <body>
                <Header />
                <div className="container">{children}</div>
                <Footer />
            </body>
        </html>
    );
}
