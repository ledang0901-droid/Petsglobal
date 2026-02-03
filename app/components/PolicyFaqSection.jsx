"use client";

import { useMemo, useState } from "react";

export default function PolicyFaqSection({ policies, faqs }) {
    const [openIndex, setOpenIndex] = useState(0);
    const [showAll, setShowAll] = useState(false);

    const visibleFaqs = useMemo(() => {
        if (showAll) {
            return faqs;
        }
        return faqs.slice(0, 6);
    }, [faqs, showAll]);

    const toggleFaq = (index) => {
        setOpenIndex((prev) => (prev === index ? -1 : index));
    };

    return (
        <section className="section policy-faq" aria-labelledby="policy-faq-title">
            <div className="policy-column">
                <h2 id="policy-faq-title" className="section-title" style={{ marginTop: 0 }}>
                    Chính sách
                </h2>
                <div className="policy-list">
                    {policies.map((item) => (
                        <a key={item.title} className="policy-item" href={item.href}>
                            <span className="policy-icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d={item.icon} />
                                </svg>
                            </span>
                            <span className="policy-text">
                                <span className="policy-title">{item.title}</span>
                                <span className="policy-desc">{item.description}</span>
                            </span>
                        </a>
                    ))}
                </div>
            </div>

            <div className="faq-column">
                <div className="faq-header">
                    <h2 className="section-title" style={{ marginTop: 0 }}>
                        Hỏi đáp
                    </h2>
                    {faqs.length > 6 && (
                        <button
                            type="button"
                            className="button ghost faq-more"
                            onClick={() => setShowAll((prev) => !prev)}
                        >
                            {showAll ? "Thu gọn" : "Xem thêm"}
                        </button>
                    )}
                </div>
                <div className="faq-list">
                    {visibleFaqs.map((item, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div
                                key={item.question}
                                className={`faq-item ${isOpen ? "open" : ""}`}
                            >
                                <button
                                    type="button"
                                    className="faq-question"
                                    aria-expanded={isOpen}
                                    onClick={() => toggleFaq(index)}
                                >
                                    <span>{item.question}</span>
                                    <span className="faq-chevron" aria-hidden="true">▾</span>
                                </button>
                                <div className={`faq-answer ${isOpen ? "open" : ""}`}>
                                    <div className="faq-answer-inner">
                                        <p>{item.answer}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
