"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Input from "./Input";

const productItems = [
    {
        label: "Tất cả danh mục sản phẩm",
        href: "/danh-muc"
    },
    {
        label: "Thức ăn cho chó",
        href: "/search?category=Th%E1%BB%A9c%20%C4%83n%20cho%20ch%C3%B3"
    },
    {
        label: "Thức ăn cho mèo",
        href: "/search?category=Th%E1%BB%A9c%20%C4%83n%20cho%20m%C3%A8o"
    },
    {
        label: "Thức ăn cho cá",
        href: "/search?category=Th%E1%BB%A9c%20%C4%83n%20cho%20c%C3%A1"
    },
    {
        label: "Chăm sóc & bổ sung",
        href: "/search?category=Ch%C4%83m%20s%C3%B3c%20%26%20b%E1%BB%95%20sung"
    }
];

const nutritionItems = [
    { label: "Kiến thức dinh dưỡng", href: "/nutrition/knowledge" },
    { label: "Hướng dẫn sử dụng", href: "/nutrition/guides" },
    { label: "Câu hỏi thường gặp (FAQ)", href: "/nutrition/faq" }
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [searchOpen, setSearchOpen] = useState(false);

    const toggleDropdown = (key) => {
        setActiveDropdown((prev) => (prev === key ? null : key));
    };

    return (
        <header className="header">
            <div className="container header-inner">
                <Link href="/" className="logo">
                    <Image
                        src="/logo-pets-global.png"
                        alt="PETS GLOBAL logo"
                        width={56}
                        height={56}
                        className="logo-image"
                        unoptimized
                        priority
                    />
                    <span className="logo-text">
                        PETS GLOBAL
                        <span className="logo-sub">Food for Pets</span>
                    </span>
                </Link>

                <nav className={`nav-main ${menuOpen ? "open" : ""}`}>
                    <Link className="nav-link" href="/">
                        Trang chủ
                    </Link>

                    <div
                        className={`nav-item dropdown ${activeDropdown === "products" ? "open" : ""
                            }`}
                    >
                        <button
                            className="nav-link highlight"
                            type="button"
                            onClick={() => toggleDropdown("products")}
                        >
                            Sản phẩm
                            <span className="chevron">▾</span>
                        </button>
                        <div className="dropdown-panel">
                            {productItems.map((item) => (
                                <Link key={item.label} href={item.href} className="dropdown-link">
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div
                        className={`nav-item dropdown ${activeDropdown === "nutrition" ? "open" : ""
                            }`}
                    >
                        <button
                            className="nav-link"
                            type="button"
                            onClick={() => toggleDropdown("nutrition")}
                        >
                            Dinh dưỡng
                            <span className="chevron">▾</span>
                        </button>
                        <div className="dropdown-panel">
                            {nutritionItems.map((item) => (
                                <Link key={item.label} href={item.href} className="dropdown-link">
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <Link className="nav-link" href="/distribution">
                        Phân phối
                    </Link>
                    <Link className="nav-link" href="/about">
                        Về PETS GLOBAL
                    </Link>
                    <Link className="nav-link" href="/contact">
                        Liên hệ
                    </Link>
                </nav>

                <div className="header-actions">
                    <button
                        className="icon-button"
                        type="button"
                        aria-label="Tìm kiếm"
                        onClick={() => setSearchOpen((prev) => !prev)}
                    >
                        <span className="icon">🔍</span>
                    </button>
                    <button
                        className="icon-button hamburger"
                        type="button"
                        aria-label="Mở menu"
                        onClick={() => setMenuOpen((prev) => !prev)}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </div>

            <div className={`search-panel ${searchOpen ? "open" : ""}`}>
                <div className="container search-inner">
                    <Input
                        type="text"
                        placeholder="Tìm kiếm sản phẩm..."
                        className="search-input"
                        aria-label="Tìm kiếm sản phẩm"
                    />
                    <Link className="button" href="/search">
                        Tìm kiếm
                    </Link>
                </div>
            </div>
        </header>
    );
}
