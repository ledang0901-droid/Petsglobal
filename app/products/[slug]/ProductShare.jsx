"use client";

import { useState } from "react";

export default function ProductShare({ productUrl, productName }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(productUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            setCopied(false);
        }
    };

    const openShare = (url) => {
        window.open(url, "_blank", "noopener,noreferrer");
    };

    return (
        <div className="product-share">
            <span className="product-label">Chia sẻ sản phẩm</span>
            <div className="product-share-actions">
                <button className="button ghost" type="button" onClick={handleCopy}>
                    {copied ? "Đã copy" : "Copy link"}
                </button>
                <button
                    className="button ghost"
                    type="button"
                    onClick={() =>
                        openShare(
                            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                                productUrl
                            )}`
                        )
                    }
                >
                    Facebook
                </button>
                <button
                    className="button ghost"
                    type="button"
                    onClick={() =>
                        openShare(
                            `https://zalo.me/share?url=${encodeURIComponent(productUrl)}&title=${encodeURIComponent(
                                productName
                            )}`
                        )
                    }
                >
                    Zalo
                </button>
            </div>
        </div>
    );
}
