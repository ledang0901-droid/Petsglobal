type USPItem = {
    title: string;
    description: string;
    iconPath: string;
    iconLabel: string;
};

const uspItems: USPItem[] = [
    {
        title: "Nguồn hàng ổn định",
        description:
            "Chọn lọc kỹ, chất lượng ổn định, phù hợp bán lẻ và phân phối.",
        iconPath: "M12 4l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V7l7-3z",
        iconLabel: "Chất lượng ổn định"
    },
    {
        title: "Dinh dưỡng an toàn",
        description:
            "Công thức hướng đến dinh dưỡng lâu dài, dễ sử dụng hằng ngày.",
        iconPath: "M12 4c-4 0-6 3-6 6 0 4 2.5 7 6 10 3.5-3 6-6 6-10 0-3-2-6-6-6z",
        iconLabel: "Dinh dưỡng an toàn"
    },
    {
        title: "Phân phối linh hoạt",
        description: "Phù hợp cho nuôi gia đình, cửa hàng và đại lý.",
        iconPath: "M3 7h11v8H3z M14 9h4l3 3v3h-7z M6 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z",
        iconLabel: "Phân phối linh hoạt"
    },
    {
        title: "Giao hàng nhanh",
        description: "Hỗ trợ giao nội thành và toàn quốc.",
        iconPath: "M4 7h10v8H4z M14 9h4l3 3v3h-7z M7 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z M18 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z",
        iconLabel: "Giao hàng nhanh"
    }
];

export default function USPSection() {
    return (
        <section className="usp-section" aria-labelledby="usp-title">
            {/* Tiêu đề section */}
            <header className="usp-header">
                <h2 id="usp-title" className="section-title">
                    Lý Do Chọn PETS GLOBAL
                </h2>
                <p className="muted">
                    Doanh nghiệp thật, vận hành ổn định, phù hợp bán lẻ và phân phối.
                </p>
            </header>

            {/* Danh sách USP */}
            <div className="usp-grid">
                {uspItems.map((item) => (
                    <article key={item.title} className="usp-card">
                        <div className="usp-icon" aria-label={item.iconLabel} role="img">
                            <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <title>{item.iconLabel}</title>
                                <path d={item.iconPath} />
                            </svg>
                        </div>
                        <h3 className="usp-title">{item.title}</h3>
                        <p className="usp-description">{item.description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
