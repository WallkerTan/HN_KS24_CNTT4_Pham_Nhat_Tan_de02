import React, { useEffect, useState } from "react";

const SKU_REGEX = /^[A-Z]{2}-\d{5}$/;

const EMPTY = { name: "", sku: "", category: "", price: "", stock: "", status: "active" };

const validate = (v) => {
    const errors = {};
    const name = v.name.trim();
    if (!name) errors.name = "Vui lòng nhập tên sách";
    else if (name.length < 3 || name.length > 100) errors.name = "Tên sách phải từ 3 đến 100 ký tự";

    if (!v.sku.trim()) errors.sku = "Vui lòng nhập mã SKU";
    else if (!SKU_REGEX.test(v.sku.trim())) errors.sku = "SKU phải đúng dạng AB-12345";

    if (!v.category) errors.category = "Vui lòng chọn danh mục";

    const priceStr = String(v.price).trim();
    if (priceStr === "" || !(Number(priceStr) > 0)) errors.price = "Giá phải là số lớn hơn 0";

    const stockStr = String(v.stock).trim();
    if (stockStr === "" || !Number.isInteger(Number(stockStr)) || Number(stockStr) < 0)
        errors.stock = "Tồn kho phải là số nguyên không âm";

    if (!["active", "inactive"].includes(v.status)) errors.status = "Trạng thái không hợp lệ";

    return errors;
};

const optionValue = (c) => (typeof c === "object" ? (c.value ?? c.id ?? c.name) : c);
const optionLabel = (c) => (typeof c === "object" ? (c.name ?? c.label ?? c.value) : c);

const ProductForm = ({
    initialValues,
    categories = [],
    saving = false,
    serverErrors = {},
    onSubmit,
    onCancel,
}) => {
    const [values, setValues] = useState({ ...EMPTY, ...initialValues });
    const [errors, setErrors] = useState({});

    // Điền sẵn dữ liệu khi trang Sửa tải xong
    useEffect(() => {
        if (initialValues) setValues({ ...EMPTY, ...initialValues });
    }, [initialValues]);

    // Lỗi từ server (vd: 409 SKU trùng) - giữ nguyên dữ liệu đã nhập
    useEffect(() => {
        if (serverErrors && Object.keys(serverErrors).length > 0) {
            setErrors((prev) => ({ ...prev, ...serverErrors }));
        }
    }, [serverErrors]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setValues((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: undefined }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const found = validate(values);
        setErrors(found);
        if (Object.keys(found).length > 0) return;
        onSubmit({
            name: values.name.trim(),
            sku: values.sku.trim(),
            category: values.category,
            price: Number(values.price),
            stock: Number(values.stock),
            status: values.status,
        });
    };

    const Error = ({ field }) => (
        <div className="field-error" data-testid={`field-error-${field}`}>
            {errors[field] || ""}
        </div>
    );

    return (
        <form className="product-form" data-testid="product-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
                <label htmlFor="name">Tên sách</label>
                <input id="name" name="name" type="text" value={values.name} onChange={handleChange} />
                <Error field="name" />
            </div>

            <div className="form-group">
                <label htmlFor="sku">Mã SKU</label>
                <input
                    id="sku"
                    name="sku"
                    type="text"
                    placeholder="AB-12345"
                    value={values.sku}
                    onChange={handleChange}
                />
                <Error field="sku" />
            </div>

            <div className="form-group">
                <label htmlFor="category">Danh mục</label>
                <select id="category" name="category" value={values.category} onChange={handleChange}>
                    <option value="">-- Chọn danh mục --</option>
                    {categories.map((c) => (
                        <option key={optionValue(c)} value={optionValue(c)}>
                            {optionLabel(c)}
                        </option>
                    ))}
                </select>
                <Error field="category" />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="price">Giá</label>
                    <input
                        id="price"
                        name="price"
                        type="number"
                        step="any"
                        value={values.price}
                        onChange={handleChange}
                    />
                    <Error field="price" />
                </div>

                <div className="form-group">
                    <label htmlFor="stock">Tồn kho</label>
                    <input
                        id="stock"
                        name="stock"
                        type="number"
                        step="1"
                        value={values.stock}
                        onChange={handleChange}
                    />
                    <Error field="stock" />
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="status">Trạng thái</label>
                <select id="status" name="status" value={values.status} onChange={handleChange}>
                    <option value="active">Đang phát hành</option>
                    <option value="inactive">Ngừng phát hành</option>
                </select>
                <Error field="status" />
            </div>

            <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={onCancel}>
                    Huỷ
                </button>
                <button type="submit" className="btn-primary" data-testid="submit-button" disabled={saving}>
                    Lưu
                </button>
            </div>
        </form>
    );
};

export default ProductForm;
