"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

const currencyFormatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
});

const PRODUCT_BUCKET = "product-images";
const CATEGORY_BUCKET = "category-images";

export default function AdminPage() {
    const [items, setItems] = useState([]);
    const [categories, setCategories] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [editingCategoryId, setEditingCategoryId] = useState(null);
    const [dragIndex, setDragIndex] = useState(null);
    const [form, setForm] = useState({
        name: "",
        price: "",
        categoryId: "",
        description: "",
        status: "in_stock",
        nutrition: "",
        usage: "",
        benefits: "",
        imageFiles: [],
        imagePreviews: [],
        gallery: []
    });
    const [categoryForm, setCategoryForm] = useState({
        name: "",
        slug: "",
        description: "",
        sortOrder: "0",
        imageFile: null,
        imagePreview: "",
        imageUrl: ""
    });
    const [status, setStatus] = useState({ loading: true, error: "" });

    const canSubmit = useMemo(
        () =>
            form.name.trim() &&
            form.price.trim() &&
            !Number.isNaN(Number(form.price)) &&
            form.categoryId.trim() &&
            form.description.trim(),
        [form]
    );

    useEffect(() => {
        const loadProducts = async () => {
            setStatus({ loading: true, error: "" });
            const [productsResult, categoriesResult] = await Promise.all([
                supabase
                    .from("products")
                    .select(
                        "id,name,price,category_id,description,slug,gallery,status,nutrition,usage,benefits,created_at"
                    )
                    .order("created_at", { ascending: false }),
                supabase
                    .from("categories")
                    .select("id,name,slug,description,sort_order,image_url")
                    .order("sort_order", { ascending: true })
            ]);

            if (productsResult.error) {
                setStatus({ loading: false, error: productsResult.error.message });
                return;
            }

            if (categoriesResult.error) {
                setStatus({ loading: false, error: categoriesResult.error.message });
                return;
            }

            setItems(productsResult.data ?? []);
            setCategories(categoriesResult.data ?? []);
            setStatus({ loading: false, error: "" });
        };

        loadProducts();
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (event) => {
        const files = Array.from(event.target.files ?? []);
        if (files.length === 0) {
            return;
        }

        const previews = files.map((file) => URL.createObjectURL(file));
        setForm((prev) => ({
            ...prev,
            imageFiles: [...prev.imageFiles, ...files],
            imagePreviews: [...prev.imagePreviews, ...previews]
        }));

        event.target.value = "";
    };

    const handleCategoryChange = (event) => {
        const { name, value } = event.target;
        setCategoryForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleCategoryFileChange = (event) => {
        const file = event.target.files?.[0];
        if (!file) {
            return;
        }
        const preview = URL.createObjectURL(file);
        setCategoryForm((prev) => ({
            ...prev,
            imageFile: file,
            imagePreview: preview
        }));
        event.target.value = "";
    };

    const getStoragePathFromUrl = (url, bucketName = PRODUCT_BUCKET) => {
        try {
            const parsed = new URL(url);
            const marker = `/storage/v1/object/public/${bucketName}/`;
            const index = parsed.pathname.indexOf(marker);
            if (index >= 0) {
                return decodeURIComponent(parsed.pathname.slice(index + marker.length));
            }
        } catch {
            // ignore
        }

        const fallback = `/storage/v1/object/public/${bucketName}/`;
        const split = url.split(fallback);
        if (split.length > 1) {
            return decodeURIComponent(split[1]);
        }

        return null;
    };

    const handleRemoveNewImage = (index) => {
        const confirmed = window.confirm("Gỡ ảnh này?");
        if (!confirmed) {
            return;
        }

        setForm((prev) => ({
            ...prev,
            imageFiles: prev.imageFiles.filter((_, idx) => idx !== index),
            imagePreviews: prev.imagePreviews.filter((_, idx) => idx !== index)
        }));
    };

    const handleRemoveExistingImage = async (index) => {
        const url = form.gallery[index];
        if (!url) {
            return;
        }

        const confirmed = window.confirm("Xóa ảnh khỏi Storage?");
        if (!confirmed) {
            return;
        }

        const path = getStoragePathFromUrl(url, PRODUCT_BUCKET);
        if (path) {
            const { error } = await supabase.storage.from(PRODUCT_BUCKET).remove([path]);
            if (error) {
                setStatus((prev) => ({
                    ...prev,
                    error: `Xóa ảnh thất bại: ${error.message}`
                }));
                return;
            }
        }

        setForm((prev) => ({
            ...prev,
            gallery: prev.gallery.filter((_, idx) => idx !== index)
        }));
    };

    const handleCategorySubmit = async (event) => {
        event.preventDefault();

        if (!categoryForm.name.trim()) {
            setStatus((prev) => ({ ...prev, error: "Vui lòng nhập tên danh mục." }));
            return;
        }

        setStatus((prev) => ({ ...prev, error: "" }));

        let imageUrl = categoryForm.imageUrl;
        if (categoryForm.imageFile) {
            if (categoryForm.imageUrl) {
                const existingPath = getStoragePathFromUrl(
                    categoryForm.imageUrl,
                    CATEGORY_BUCKET
                );
                if (existingPath) {
                    await supabase.storage
                        .from(CATEGORY_BUCKET)
                        .remove([existingPath]);
                }
            }

            const fileExt = categoryForm.imageFile.name.split(".").pop();
            const fileName = `${crypto.randomUUID()}.${fileExt}`;
            const filePath = `categories/${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from(CATEGORY_BUCKET)
                .upload(filePath, categoryForm.imageFile, { upsert: false });

            if (uploadError) {
                setStatus((prev) => ({
                    ...prev,
                    error: `Upload ảnh danh mục thất bại: ${uploadError.message}`
                }));
                return;
            }

            const { data: publicData } = supabase.storage
                .from(CATEGORY_BUCKET)
                .getPublicUrl(filePath);

            imageUrl = publicData?.publicUrl || "";
        }

        const slugValue =
            categoryForm.slug.trim() ||
            categoryForm.name
                .trim()
                .toLowerCase()
                .replace(/[^a-z0-9\s-]/g, "")
                .replace(/\s+/g, "-");

        const payload = {
            name: categoryForm.name.trim(),
            slug: slugValue,
            description: categoryForm.description.trim() || null,
            sort_order: Number(categoryForm.sortOrder) || 0,
            image_url: imageUrl || null
        };

        if (editingCategoryId) {
            const { data, error } = await supabase
                .from("categories")
                .update(payload)
                .eq("id", editingCategoryId)
                .select()
                .single();

            if (error) {
                setStatus((prev) => ({ ...prev, error: error.message }));
                return;
            }

            setCategories((prev) =>
                prev
                    .map((item) => (item.id === editingCategoryId ? data : item))
                    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
            );
            setEditingCategoryId(null);
        } else {
            const { data, error } = await supabase
                .from("categories")
                .insert(payload)
                .select()
                .single();

            if (error) {
                setStatus((prev) => ({ ...prev, error: error.message }));
                return;
            }

            setCategories((prev) =>
                [...prev, data].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
            );
        }

        setCategoryForm({
            name: "",
            slug: "",
            description: "",
            sortOrder: "0",
            imageFile: null,
            imagePreview: "",
            imageUrl: ""
        });
    };

    const handleCategoryEdit = (category) => {
        setEditingCategoryId(category.id);
        setCategoryForm({
            name: category.name || "",
            slug: category.slug || "",
            description: category.description || "",
            sortOrder: String(category.sort_order ?? 0),
            imageFile: null,
            imagePreview: category.image_url || "",
            imageUrl: category.image_url || ""
        });
    };

    const handleCategoryDelete = async (category) => {
        const confirmed = window.confirm("Xóa danh mục này?");
        if (!confirmed) {
            return;
        }

        if (category.image_url) {
            const path = getStoragePathFromUrl(category.image_url, CATEGORY_BUCKET);
            if (path) {
                await supabase.storage.from(CATEGORY_BUCKET).remove([path]);
            }
        }

        const { error } = await supabase.from("categories").delete().eq("id", category.id);
        if (error) {
            setStatus((prev) => ({ ...prev, error: error.message }));
            return;
        }

        setCategories((prev) => prev.filter((item) => item.id !== category.id));
    };

    const reorderImages = (fromIndex, toIndex) => {
        if (fromIndex === null || toIndex === null || fromIndex === toIndex) {
            return;
        }

        const combined = [
            ...form.gallery.map((url) => ({ type: "existing", url })),
            ...form.imagePreviews.map((preview, index) => ({
                type: "new",
                preview,
                file: form.imageFiles[index]
            }))
        ];

        const item = combined[fromIndex];
        if (!item) {
            return;
        }

        const updated = [...combined];
        updated.splice(fromIndex, 1);
        updated.splice(toIndex, 0, item);

        const nextGallery = updated
            .filter((entry) => entry.type === "existing")
            .map((entry) => entry.url);
        const nextPreviews = updated
            .filter((entry) => entry.type === "new")
            .map((entry) => entry.preview);
        const nextFiles = updated
            .filter((entry) => entry.type === "new")
            .map((entry) => entry.file);

        setForm((prev) => ({
            ...prev,
            gallery: nextGallery,
            imagePreviews: nextPreviews,
            imageFiles: nextFiles
        }));
    };

    const handleAdd = async (event) => {
        event.preventDefault();
        if (!canSubmit) {
            return;
        }

        setStatus((prev) => ({ ...prev, error: "" }));
        let gallery = Array.isArray(form.gallery) ? [...form.gallery] : [];

        if (form.imageFiles.length > 0) {
            const uploadedUrls = [];

            for (const file of form.imageFiles) {
                const fileExt = file.name.split(".").pop();
                const fileName = `${crypto.randomUUID()}.${fileExt}`;
                const filePath = `products/${fileName}`;

                const { error: uploadError } = await supabase.storage
                    .from(PRODUCT_BUCKET)
                    .upload(filePath, file, { upsert: false });

                if (uploadError) {
                    setStatus((prev) => ({
                        ...prev,
                        error: `Upload ảnh thất bại: ${uploadError.message}`
                    }));
                    return;
                }

                const { data: publicData } = supabase.storage
                    .from(PRODUCT_BUCKET)
                    .getPublicUrl(filePath);

                if (publicData?.publicUrl) {
                    uploadedUrls.push(publicData.publicUrl);
                }
            }

            gallery = [...gallery, ...uploadedUrls];
        }

        const payload = {
            name: form.name.trim(),
            price: Number(form.price),
            category_id: form.categoryId.trim(),
            description: form.description.trim(),
            status: form.status.trim() || "in_stock",
            nutrition: form.nutrition.trim() || null,
            usage: form.usage.trim() || null,
            benefits: form.benefits
                .split("\n")
                .map((item) => item.trim())
                .filter(Boolean),
            gallery,
            slug: form.name
                .trim()
                .toLowerCase()
                .replace(/[^a-z0-9\s-]/g, "")
                .replace(/\s+/g, "-")
        };

        if (editingId) {
            const { data, error } = await supabase
                .from("products")
                .update(payload)
                .eq("id", editingId)
                .select()
                .single();

            if (error) {
                setStatus((prev) => ({ ...prev, error: error.message }));
                return;
            }

            setItems((prev) =>
                prev.map((item) => (item.id === editingId ? data : item))
            );
            setEditingId(null);
        } else {
            const { data, error } = await supabase
                .from("products")
                .insert(payload)
                .select()
                .single();

            if (error) {
                setStatus((prev) => ({ ...prev, error: error.message }));
                return;
            }

            setItems((prev) => [data, ...prev]);
        }

        setForm({
            name: "",
            price: "",
            categoryId: "",
            description: "",
            status: "in_stock",
            nutrition: "",
            usage: "",
            benefits: "",
            imageFiles: [],
            imagePreviews: [],
            gallery: []
        });
    };

    const handleDelete = async (id) => {
        const { error } = await supabase.from("products").delete().eq("id", id);
        if (error) {
            setStatus((prev) => ({ ...prev, error: error.message }));
            return;
        }
        setItems((prev) => prev.filter((item) => item.id !== id));
    };

    const handleEdit = (item) => {
        setEditingId(item.id);
        setForm({
            name: item.name,
            price: String(item.price),
            categoryId: item.category_id ?? "",
            description: item.description,
            status: item.status || "in_stock",
            nutrition: item.nutrition || "",
            usage: item.usage || "",
            benefits: Array.isArray(item.benefits) ? item.benefits.join("\n") : "",
            imageFiles: [],
            imagePreviews: [],
            gallery: Array.isArray(item.gallery) ? item.gallery : []
        });
    };

    const categoryMap = useMemo(() => {
        const map = new Map();
        categories.forEach((item) => {
            map.set(item.id, item.name);
        });
        return map;
    }, [categories]);

    return (
        <main className="admin-page">
            <section className="admin-header">
                <h1>Quản lý sản phẩm</h1>
                <p className="muted">
                    Thêm, chỉnh sửa nhanh thông tin sản phẩm dành cho quản trị.
                </p>
                {status.error && <p className="admin-error">{status.error}</p>}
            </section>

            <section className="admin-card" aria-label="Thêm sản phẩm">
                <h2 className="admin-title">
                    {editingId ? "Cập nhật sản phẩm" : "Thêm sản phẩm mới"}
                </h2>
                <form className="admin-form" onSubmit={handleAdd}>
                    <div className="admin-field">
                        <label htmlFor="name">Tên sản phẩm</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            className="input"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Ví dụ: PETS GLOBAL – Dog Food Balanced Nutrition"
                            required
                        />
                    </div>
                    <div className="admin-field">
                        <label htmlFor="price">Giá (VND)</label>
                        <input
                            id="price"
                            name="price"
                            type="number"
                            className="input"
                            value={form.price}
                            onChange={handleChange}
                            placeholder="95000"
                            min="0"
                            required
                        />
                    </div>
                    <div className="admin-field">
                        <label htmlFor="category">Danh mục</label>
                        <select
                            id="category"
                            name="categoryId"
                            className="input"
                            value={form.categoryId}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Chọn danh mục</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="admin-field">
                        <label htmlFor="status">Trạng thái</label>
                        <select
                            id="status"
                            name="status"
                            className="input"
                            value={form.status}
                            onChange={handleChange}
                        >
                            <option value="in_stock">Còn hàng</option>
                            <option value="out_of_stock">Hết hàng</option>
                            <option value="pre_order">Đặt trước</option>
                        </select>
                    </div>
                    <div className="admin-field admin-field-full">
                        <label htmlFor="description">Mô tả</label>
                        <textarea
                            id="description"
                            name="description"
                            className="input textarea"
                            value={form.description}
                            onChange={handleChange}
                            placeholder="Mô tả ngắn về sản phẩm"
                            rows={3}
                            required
                        />
                    </div>
                    <div className="admin-field admin-field-full">
                        <label htmlFor="benefits">Lợi ích nổi bật (mỗi dòng 1 ý)</label>
                        <textarea
                            id="benefits"
                            name="benefits"
                            className="input textarea"
                            value={form.benefits}
                            onChange={handleChange}
                            placeholder="Ví dụ:\nHỗ trợ tiêu hóa\nBóng mượt lông"
                            rows={3}
                        />
                    </div>
                    <div className="admin-field admin-field-full">
                        <label htmlFor="nutrition">Thành phần & dinh dưỡng</label>
                        <textarea
                            id="nutrition"
                            name="nutrition"
                            className="input textarea"
                            value={form.nutrition}
                            onChange={handleChange}
                            placeholder="Thông tin thành phần/dinh dưỡng (văn bản)"
                            rows={3}
                        />
                    </div>
                    <div className="admin-field admin-field-full">
                        <label htmlFor="usage">Hướng dẫn sử dụng</label>
                        <textarea
                            id="usage"
                            name="usage"
                            className="input textarea"
                            value={form.usage}
                            onChange={handleChange}
                            placeholder="Cách dùng, bảo quản, liều lượng..."
                            rows={3}
                        />
                    </div>
                    <div className="admin-field">
                        <label htmlFor="image">Ảnh sản phẩm</label>
                        <input
                            id="image"
                            name="image"
                            type="file"
                            accept="image/*"
                            className="input file-input"
                            multiple
                            onChange={handleFileChange}
                        />
                    </div>
                    {(form.gallery.length > 0 || form.imagePreviews.length > 0) && (
                        <div className="admin-field admin-field-full">
                            <label>Preview</label>
                            <div
                                style={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: "12px"
                                }}
                            >
                                {[
                                    ...form.gallery.map((url) => ({
                                        type: "existing",
                                        url
                                    })),
                                    ...form.imagePreviews.map((preview, index) => ({
                                        type: "new",
                                        preview,
                                        fileIndex: index
                                    }))
                                ].map((item, index) => (
                                    <div
                                        key={`${item.type}-${item.type === "existing" ? item.url : item.preview}`}
                                        draggable
                                        onDragStart={() => setDragIndex(index)}
                                        onDragOver={(event) => event.preventDefault()}
                                        onDrop={() => {
                                            reorderImages(dragIndex, index);
                                            setDragIndex(null);
                                        }}
                                        onDragEnd={() => setDragIndex(null)}
                                        style={{ cursor: "grab" }}
                                    >
                                        <div style={{ position: "relative" }}>
                                            <span
                                                aria-hidden="true"
                                                style={{
                                                    position: "absolute",
                                                    top: "6px",
                                                    right: "6px",
                                                    background: "#1b6ef3",
                                                    color: "#fff",
                                                    fontSize: "12px",
                                                    padding: "3px 8px",
                                                    borderRadius: "8px",
                                                    letterSpacing: "0.5px",
                                                    fontWeight: 600,
                                                    boxShadow: "0 6px 16px rgba(27, 110, 243, 0.3)"
                                                }}
                                            >
                                                KÉO
                                            </span>
                                            <div className="admin-preview">
                                                <img
                                                    src={item.type === "existing" ? item.url : item.preview}
                                                    alt={
                                                        item.type === "existing"
                                                            ? `Ảnh ${index + 1}`
                                                            : `Ảnh mới ${index + 1}`
                                                    }
                                                />
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            className="button ghost"
                                            onClick={() =>
                                                item.type === "existing"
                                                    ? handleRemoveExistingImage(
                                                        form.gallery.indexOf(item.url)
                                                    )
                                                    : handleRemoveNewImage(item.fileIndex)
                                            }
                                        >
                                            Gỡ ảnh
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    <div className="admin-actions">
                        <button className="button" type="submit" disabled={!canSubmit}>
                            {editingId ? "Lưu cập nhật" : "Thêm sản phẩm"}
                        </button>
                    </div>
                </form>
            </section>

            <section className="admin-card" aria-label="Quản lý danh mục">
                <h2 className="admin-title">
                    {editingCategoryId ? "Cập nhật danh mục" : "Thêm danh mục"}
                </h2>
                <form className="admin-form" onSubmit={handleCategorySubmit}>
                    <div className="admin-field">
                        <label htmlFor="categoryName">Tên danh mục</label>
                        <input
                            id="categoryName"
                            name="name"
                            type="text"
                            className="input"
                            value={categoryForm.name}
                            onChange={handleCategoryChange}
                            placeholder="Ví dụ: Thức ăn cho chó"
                            required
                        />
                    </div>
                    <div className="admin-field">
                        <label htmlFor="categorySlug">Slug</label>
                        <input
                            id="categorySlug"
                            name="slug"
                            type="text"
                            className="input"
                            value={categoryForm.slug}
                            onChange={handleCategoryChange}
                            placeholder="vi-du: thuc-an-cho-cho"
                        />
                    </div>
                    <div className="admin-field">
                        <label htmlFor="sortOrder">Thứ tự</label>
                        <input
                            id="sortOrder"
                            name="sortOrder"
                            type="number"
                            className="input"
                            value={categoryForm.sortOrder}
                            onChange={handleCategoryChange}
                            placeholder="0"
                        />
                    </div>
                    <div className="admin-field admin-field-full">
                        <label htmlFor="categoryDescription">Mô tả</label>
                        <textarea
                            id="categoryDescription"
                            name="description"
                            className="input textarea"
                            value={categoryForm.description}
                            onChange={handleCategoryChange}
                            placeholder="Mô tả ngắn về danh mục"
                            rows={3}
                        />
                    </div>
                    <div className="admin-field">
                        <label htmlFor="categoryImage">Ảnh danh mục</label>
                        <input
                            id="categoryImage"
                            name="categoryImage"
                            type="file"
                            accept="image/*"
                            className="input file-input"
                            onChange={handleCategoryFileChange}
                        />
                    </div>
                    {categoryForm.imagePreview && (
                        <div className="admin-field">
                            <label>Preview</label>
                            <div className="admin-preview">
                                <img src={categoryForm.imagePreview} alt="Preview" />
                            </div>
                        </div>
                    )}
                    <div className="admin-actions">
                        <button className="button" type="submit">
                            {editingCategoryId ? "Lưu danh mục" : "Thêm danh mục"}
                        </button>
                    </div>
                </form>

                <div className="admin-list" style={{ marginTop: "24px" }}>
                    {categories.length === 0 && (
                        <p className="muted">Chưa có danh mục nào.</p>
                    )}
                    {categories.map((category) => (
                        <article key={category.id} className="admin-item">
                            {category.image_url ? (
                                <img
                                    src={category.image_url}
                                    alt={category.name}
                                    className="admin-thumb"
                                />
                            ) : (
                                <div className="admin-thumb placeholder" aria-hidden="true">
                                    IMG
                                </div>
                            )}
                            <div>
                                <strong>{category.name}</strong>
                                <p className="muted">{category.description}</p>
                                <div className="admin-meta">
                                    <span>{category.slug}</span>
                                    <span>Thứ tự: {category.sort_order ?? 0}</span>
                                </div>
                            </div>
                            <div className="admin-item-actions">
                                <button
                                    className="button ghost"
                                    type="button"
                                    onClick={() => handleCategoryEdit(category)}
                                >
                                    Sửa
                                </button>
                                <button
                                    className="button ghost"
                                    type="button"
                                    onClick={() => handleCategoryDelete(category)}
                                >
                                    Xóa
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="admin-card" aria-label="Danh sách sản phẩm">
                <h2 className="admin-title">Danh sách sản phẩm</h2>
                <div className="admin-list">
                    {status.loading && <p className="muted">Đang tải dữ liệu...</p>}
                    {!status.loading && items.length === 0 && (
                        <p className="muted">Chưa có sản phẩm nào.</p>
                    )}
                    {items.map((item) => {
                        const thumbnail = Array.isArray(item.gallery)
                            ? item.gallery[0]
                            : "";

                        return (
                            <article key={item.id} className="admin-item">
                                {thumbnail ? (
                                    <img
                                        src={thumbnail}
                                        alt={item.name}
                                        className="admin-thumb"
                                    />
                                ) : (
                                    <div
                                        className="admin-thumb placeholder"
                                        aria-hidden="true"
                                    >
                                        IMG
                                    </div>
                                )}
                                <div>
                                    <strong>{item.name}</strong>
                                    <p className="muted">{item.description}</p>
                                    <div className="admin-meta">
                                        <span>{categoryMap.get(item.category_id) ?? "Chưa gán"}</span>
                                        <span>{currencyFormatter.format(item.price)}</span>
                                        <span>{item.status || "in_stock"}</span>
                                    </div>
                                </div>
                                <div className="admin-item-actions">
                                    <button
                                        className="button ghost"
                                        type="button"
                                        onClick={() => handleEdit(item)}
                                        aria-label={`Sửa ${item.name}`}
                                    >
                                        Sửa
                                    </button>
                                    <button
                                        className="button ghost"
                                        type="button"
                                        onClick={() => handleDelete(item.id)}
                                        aria-label={`Xóa ${item.name}`}
                                    >
                                        Xóa
                                    </button>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>
        </main>
    );
}
