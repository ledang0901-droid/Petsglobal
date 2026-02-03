export const products = [
    {
        id: "pg-001",
        slug: "dog-food-balanced-nutrition-1kg",
        name: "PETS GLOBAL – Dog Food Balanced Nutrition (1kg)",
        price: 95000,
        petType: "Chó",
        category: "Thức ăn cho chó",
        weight: "1kg",
        description:
            "Thức ăn khô cho chó, công thức cân bằng dinh dưỡng, phù hợp sử dụng hằng ngày.",
        inventory: 120,
        images: [
            {
                src: "/products/dog-food-1.svg",
                alt: "Bao bì PETS GLOBAL Dog Food Balanced Nutrition 1kg"
            },
            {
                src: "/products/dog-food-2.svg",
                alt: "Hình hạt thức ăn cho chó PETS GLOBAL"
            },
            {
                src: "/products/dog-food-3.svg",
                alt: "Hình ảnh sử dụng thức ăn cho chó PETS GLOBAL"
            }
        ],
        usp: [
            "Dinh dưỡng cân bằng cho nhu cầu hằng ngày",
            "Hạt dễ nhai, phù hợp nhiều giống chó",
            "Hỗ trợ duy trì vóc dáng và năng lượng"
        ],
        overview:
            "Công thức dành cho chó trưởng thành, giúp duy trì thể trạng ổn định và hỗ trợ tiêu hóa nhẹ nhàng.",
        audience: "Chó trưởng thành, vận động vừa phải đến năng động.",
        purpose: "Bổ sung dinh dưỡng cân bằng và năng lượng mỗi ngày.",
        ingredients: ["Thịt gia cầm", "Ngũ cốc", "Dầu cá", "Vitamin tổng hợp"],
        nutrition: [
            { label: "Protein thô", value: "24%" },
            { label: "Chất béo", value: "12%" },
            { label: "Chất xơ", value: "4%" },
            { label: "Độ ẩm", value: "10%" }
        ],
        usage: [
            "Cho ăn theo khẩu phần phù hợp cân nặng.",
            "Chia 2 bữa/ngày để dễ tiêu hóa."
        ],
        dosage: [
            "5–10kg: 80–140g/ngày",
            "10–20kg: 140–240g/ngày",
            "20–30kg: 240–320g/ngày"
        ],
        storage: [
            "Đậy kín miệng túi sau khi mở.",
            "Bảo quản nơi khô ráo, tránh ánh nắng trực tiếp."
        ],
        faqs: [
            {
                question: "Bao lâu thì nên đổi khẩu phần?",
                answer: "Nên đổi khẩu phần khi thú cưng thay đổi độ tuổi hoặc mức độ vận động."
            },
            {
                question: "Có cần trộn thêm thức ăn ướt không?",
                answer: "Có thể trộn thêm để tăng độ ngon miệng, nhưng hãy giữ tổng khẩu phần phù hợp."
            }
        ]
    },
    {
        id: "pg-002",
        slug: "cat-food-complete-formula-1kg",
        name: "PETS GLOBAL – Cat Food Complete Formula (1kg)",
        price: 105000,
        petType: "Mèo",
        category: "Thức ăn cho mèo",
        weight: "1kg",
        description:
            "Hạt cho mèo với protein dễ hấp thu, hỗ trợ tiêu hóa và lông da.",
        inventory: 95,
        images: [
            {
                src: "/products/cat-food-1.svg",
                alt: "Bao bì PETS GLOBAL Cat Food Complete Formula 1kg"
            },
            {
                src: "/products/cat-food-2.svg",
                alt: "Hình hạt thức ăn cho mèo PETS GLOBAL"
            },
            {
                src: "/products/cat-food-3.svg",
                alt: "Mèo sử dụng thức ăn PETS GLOBAL"
            }
        ],
        usp: [
            "Protein dễ hấp thu cho hệ tiêu hóa",
            "Hỗ trợ lông da bóng khỏe",
            "Hương vị phù hợp khẩu vị mèo"
        ],
        overview:
            "Công thức tối ưu cho mèo trưởng thành, hỗ trợ tiêu hóa và duy trì sức khỏe lông da.",
        audience: "Mèo trưởng thành, nuôi trong nhà hoặc bán thả.",
        purpose: "Cung cấp dinh dưỡng cân bằng cho mèo mỗi ngày.",
        ingredients: ["Thịt cá", "Ngũ cốc", "Dầu gà", "Vitamin tổng hợp"],
        nutrition: [
            { label: "Protein thô", value: "28%" },
            { label: "Chất béo", value: "13%" },
            { label: "Chất xơ", value: "4%" },
            { label: "Độ ẩm", value: "10%" }
        ],
        usage: [
            "Chia khẩu phần theo cân nặng mèo.",
            "Đảm bảo luôn có nước sạch bên cạnh."
        ],
        dosage: [
            "2–4kg: 50–70g/ngày",
            "4–6kg: 70–90g/ngày",
            "6–8kg: 90–110g/ngày"
        ],
        storage: [
            "Bảo quản nơi thoáng mát, tránh ẩm.",
            "Sử dụng trong 30 ngày sau khi mở."
        ],
        faqs: [
            {
                question: "Mèo kén ăn có dùng được không?",
                answer: "Có thể cho mèo làm quen từ từ trong 3–5 ngày đầu."
            },
            {
                question: "Có cần đổi khẩu phần theo mùa không?",
                answer: "Có thể giảm nhẹ khẩu phần khi mèo ít vận động vào mùa nóng."
            }
        ]
    },
    {
        id: "pg-003",
        slug: "fish-food-pellets-250g",
        name: "PETS GLOBAL – Fish Food Pellets (250g)",
        price: 45000,
        petType: "Cá",
        category: "Thức ăn cho cá",
        weight: "250g",
        description: "Viên thức ăn cho cá cảnh, tan chậm, không làm đục nước.",
        inventory: 210,
        images: [
            {
                src: "/products/fish-food-1.svg",
                alt: "Bao bì PETS GLOBAL Fish Food Pellets 250g"
            },
            {
                src: "/products/fish-food-2.svg",
                alt: "Hạt thức ăn tan chậm cho cá cảnh"
            }
        ],
        usp: [
            "Viên tan chậm, hạn chế đục nước",
            "Dinh dưỡng phù hợp cá cảnh phổ biến",
            "Dễ cho ăn và quản lý lượng thức ăn"
        ],
        overview:
            "Viên thức ăn tan chậm giúp cá cảnh dễ tiêu hóa và giữ nước trong sạch lâu hơn.",
        audience: "Cá cảnh nước ngọt và cá nhỏ.",
        purpose: "Cung cấp dinh dưỡng ổn định, hạn chế dư thừa thức ăn.",
        ingredients: ["Bột cá", "Tảo biển", "Khoáng chất", "Vitamin tổng hợp"],
        nutrition: [
            { label: "Protein thô", value: "30%" },
            { label: "Chất béo", value: "6%" },
            { label: "Chất xơ", value: "3%" },
            { label: "Độ ẩm", value: "8%" }
        ],
        usage: ["Cho ăn lượng vừa đủ trong 2–3 phút.", "Mỗi ngày 1–2 lần."],
        dosage: ["5–10 con cá nhỏ: 2–3 nhúm nhỏ/lần"],
        storage: ["Đậy kín nắp lọ sau khi dùng.", "Tránh ánh nắng trực tiếp."],
        faqs: [
            {
                question: "Có cho cá ăn nhiều lần trong ngày không?",
                answer: "Có thể chia 1–2 lần/ngày, tránh dư thừa gây đục nước."
            },
            {
                question: "Thức ăn có làm đục nước không?",
                answer: "Viên tan chậm giúp hạn chế đục nước nếu cho đúng lượng."
            }
        ]
    },
    {
        id: "pg-004",
        slug: "vitamin-supplement-for-pets",
        name: "Vitamin & Supplement for Pets",
        price: 65000,
        petType: "Chó & Mèo",
        category: "Chăm sóc & bổ sung",
        weight: "60 viên",
        description:
            "Bổ sung vitamin và khoáng chất, hỗ trợ sức khỏe tổng thể cho thú cưng.",
        inventory: 160,
        images: [
            {
                src: "/products/supplement-1.svg",
                alt: "Hộp vitamin bổ sung PETS GLOBAL"
            },
            {
                src: "/products/supplement-2.svg",
                alt: "Viên vitamin bổ sung PETS GLOBAL"
            }
        ],
        usp: [
            "Bổ sung vitamin và khoáng chất cần thiết",
            "Hỗ trợ sức khỏe tổng thể mỗi ngày",
            "Dễ sử dụng cùng khẩu phần ăn"
        ],
        overview:
            "Viên bổ sung phù hợp cho chó mèo cần tăng cường dinh dưỡng hằng ngày.",
        audience: "Chó và mèo từ 6 tháng tuổi trở lên.",
        purpose: "Bổ sung dưỡng chất hỗ trợ sức khỏe tổng thể.",
        ingredients: ["Vitamin A, D, E", "Khoáng chất", "Chiết xuất men bia"],
        nutrition: [
            { label: "Vitamin A", value: "5.000 IU" },
            { label: "Vitamin D3", value: "500 IU" },
            { label: "Vitamin E", value: "20 IU" }
        ],
        usage: ["Cho ăn trực tiếp hoặc trộn cùng thức ăn."],
        dosage: ["Chó mèo <5kg: 1 viên/ngày", ">5kg: 2 viên/ngày"],
        storage: ["Đậy kín lọ, tránh ẩm.", "Để xa tầm tay trẻ em."],
        faqs: [
            {
                question: "Có thể dùng hằng ngày không?",
                answer: "Có thể dùng theo liều khuyến nghị để bổ sung dưỡng chất."
            },
            {
                question: "Dùng chung với thức ăn chính được không?",
                answer: "Có thể trộn cùng thức ăn hoặc cho ăn trực tiếp."
            }
        ]
    }
];

export const categories = Array.from(
    new Set(products.map((product) => product.category))
);

export const getProductBySlug = (slug) =>
    products.find((product) => product.slug === slug);
