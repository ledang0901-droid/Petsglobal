"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ images, productName }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isOpen, setIsOpen] = useState(false);

    if (!images?.length) {
        return null;
    }

    const activeImage = images[activeIndex] ?? images[0];

    return (
        <div className="product-gallery">
            <button
                type="button"
                className="product-hero"
                onClick={() => setIsOpen(true)}
                aria-label={`Phóng to ảnh ${productName}`}
            >
                <Image
                    src={activeImage.src}
                    alt={activeImage.alt}
                    fill
                    sizes="(max-width: 960px) 100vw, 520px"
                    priority={false}
                />
                <span className="product-zoom">Nhấn để xem lớn</span>
            </button>
            {images.length > 1 && (
                <div className="product-thumbs" role="list">
                    {images.map((image, index) => (
                        <button
                            key={image.src}
                            type="button"
                            className={`product-thumb ${index === activeIndex ? "active" : ""
                                }`}
                            onClick={() => setActiveIndex(index)}
                            aria-label={`Xem ảnh ${index + 1} của ${productName}`}
                            role="listitem"
                        >
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                sizes="120px"
                            />
                        </button>
                    ))}
                </div>
            )}

            {isOpen && (
                <div
                    className="product-lightbox"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Xem ảnh sản phẩm"
                    onClick={() => setIsOpen(false)}
                >
                    <div
                        className="product-lightbox-content"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="product-lightbox-close"
                            onClick={() => setIsOpen(false)}
                            aria-label="Đóng ảnh"
                        >
                            ✕
                        </button>
                        <div className="product-lightbox-image">
                            <Image
                                src={activeImage.src}
                                alt={activeImage.alt}
                                fill
                                sizes="(max-width: 960px) 92vw, 720px"
                                priority
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
