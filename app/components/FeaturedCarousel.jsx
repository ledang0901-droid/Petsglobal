"use client";

import { useMemo, useRef } from "react";
import Link from "next/link";

export default function FeaturedCarousel({ products }) {
    const trackRef = useRef(null);
    const formatter = useMemo(
        () =>
            new Intl.NumberFormat("vi-VN", {
                style: "currency",
                currency: "VND"
            }),
        []
    );

    const handleScroll = (direction) => {
        const node = trackRef.current;
        if (!node) {
            return;
        }
        const amount = Math.round(node.clientWidth * 0.9);
        node.scrollBy({
            left: direction === "left" ? -amount : amount,
            behavior: "smooth"
        });
    };

    return (
        <div className="featured-carousel">
            <div className="featured-controls" aria-label="Điều hướng sản phẩm">
                <button
                    type="button"
                    className="featured-arrow"
                    aria-label="Xem sản phẩm trước"
                    onClick={() => handleScroll("left")}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </button>
                <button
                    type="button"
                    className="featured-arrow"
                    aria-label="Xem sản phẩm tiếp theo"
                    onClick={() => handleScroll("right")}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 6l6 6-6 6" />
                    </svg>
                </button>
            </div>
            <div className="featured-scroll" ref={trackRef}>
                <div className="grid featured-grid">
                    {products.map((product) => {
                        const imageUrl = Array.isArray(product.gallery)
                            ? product.gallery[0]
                            : null;

                        return (
                            <article key={product.id} className="card featured-card">
                                <div className="featured-media">
                                    {imageUrl ? (
                                        <img
                                            src={imageUrl}
                                            alt={product.name}
                                            className="featured-image"
                                        />
                                    ) : (
                                        <div className="featured-image featured-placeholder" />
                                    )}
                                </div>
                                <div className="featured-body">
                                    <h3 className="featured-title">{product.name}</h3>
                                    {product.description && (
                                        <p className="featured-desc">{product.description}</p>
                                    )}
                                    <p className="featured-price">
                                        {formatter.format(product.price)}
                                    </p>
                                    <Link
                                        className="button featured-cta"
                                        href={`/products/${product.slug}`}
                                    >
                                        Xem chi tiết
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
