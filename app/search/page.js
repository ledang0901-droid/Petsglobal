import Link from "next/link";
import { products } from "@/lib/products";

export const metadata = {
    title: "Tìm kiếm sản phẩm | Pets Global"
};

export default function SearchPage({ searchParams }) {
    const query = (searchParams?.q || "").toLowerCase();
    const category = searchParams?.category;

    const results = products.filter((product) => {
        const matchesQuery = query
            ? product.name.toLowerCase().includes(query)
            : true;
        const matchesCategory = category ? product.category === category : true;
        return matchesQuery && matchesCategory;
    });

    return (
        <main>
            <h1>Tìm kiếm sản phẩm</h1>
            <p className="muted">
                {category ? `Danh mục: ${category}` : "Tất cả danh mục"}
            </p>
            <div className="grid">
                {results.map((product) => (
                    <div key={product.id} className="card">
                        <span className="badge">{product.category}</span>
                        <h3>{product.name}</h3>
                        <p className="muted">{product.description}</p>
                        <Link className="button" href={`/products/${product.slug}`}>
                            Xem chi tiết
                        </Link>
                    </div>
                ))}
            </div>
            {results.length === 0 && (
                <p className="muted" style={{ marginTop: 16 }}>
                    Không tìm thấy sản phẩm nào.
                </p>
            )}
        </main>
    );
}
