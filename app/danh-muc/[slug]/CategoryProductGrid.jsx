"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const currencyFormatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
});

export default function CategoryProductGrid({ products, categoryName }) {
    const [sort, setSort] = useState("default");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const filteredProducts = useMemo(() => {
        let list = [...products];
        const min = Number(minPrice);
        const max = Number(maxPrice);

        if (minPrice !== "" && !Number.isNaN(min)) {
            list = list.filter((item) => Number(item.price) >= min);
        }

        if (maxPrice !== "" && !Number.isNaN(max)) {
            list = list.filter((item) => Number(item.price) <= max);
        }

        if (sort === "price-asc") {
            list.sort((a, b) => Number(a.price) - Number(b.price));
        } else if (sort === "price-desc") {
            list.sort((a, b) => Number(b.price) - Number(a.price));
        } else if (sort === "name-asc") {
            list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
        }

        return list;
    }, [products, minPrice, maxPrice, sort]);

    return (
        <div>
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "12px",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "16px"
                }}
            >
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                    <input
                        className="input"
                        type="number"
                        placeholder="Giá tối thiểu"
                        value={minPrice}
                        onChange={(event) => setMinPrice(event.target.value)}
                        style={{ maxWidth: "160px" }}
                    />
                    <input
                        className="input"
                        type="number"
                        placeholder="Giá tối đa"
                        value={maxPrice}
                        onChange={(event) => setMaxPrice(event.target.value)}
                        style={{ maxWidth: "160px" }}
                    />
                </div>
                <select
                    className="input"
                    value={sort}
                    onChange={(event) => setSort(event.target.value)}
                    style={{ maxWidth: "220px" }}
                >
                    <option value="default">Sắp xếp mặc định</option>
                    <option value="price-asc">Giá tăng dần</option>
                    <option value="price-desc">Giá giảm dần</option>
                    <option value="name-asc">Tên A → Z</option>
                </select>
            </div>

            {filteredProducts.length === 0 ? (
                <p className="muted">Không có sản phẩm phù hợp bộ lọc.</p>
            ) : (
                <div className="grid">
                    {filteredProducts.map((product) => (
                        <article key={product.id} className="card">
                            {product.gallery?.[0] ? (
                                <img
                                    src={product.gallery[0]}
                                    alt={product.name}
                                    style={{
                                        width: "100%",
                                        height: "180px",
                                        objectFit: "cover",
                                        borderRadius: "12px"
                                    }}
                                />
                            ) : (
                                <div
                                    style={{
                                        width: "100%",
                                        height: "180px",
                                        borderRadius: "12px",
                                        border: "1px dashed var(--border)",
                                        background: "var(--neutral-50)",
                                        display: "grid",
                                        placeItems: "center",
                                        color: "var(--muted)",
                                        fontSize: "13px"
                                    }}
                                >
                                    Chưa có ảnh
                                </div>
                            )}
                            <span className="badge">{categoryName}</span>
                            <h3 className="card-title">{product.name}</h3>
                            <p className="muted">{product.description}</p>
                            <p>{currencyFormatter.format(product.price)}</p>
                            <Link className="button" href={`/products/${product.slug}`}>
                                Xem chi tiết
                            </Link>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}
