import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axiosClient";
import ProductForm from "../components/ProductForm";
import { useToast } from "../context/ToastContext";

const ProductFormPage = () => {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const { showToast } = useToast();

    const [categories, setCategories] = useState([]);
    const [initialValues, setInitialValues] = useState(null);
    const [loading, setLoading] = useState(isEdit);
    const [notFound, setNotFound] = useState(false);
    const [saving, setSaving] = useState(false);
    const [serverErrors, setServerErrors] = useState({});
    const [formError, setFormError] = useState("");

    useEffect(() => {
        api
            .get("/categories")
            .then((res) => setCategories(res.data))
            .catch(() => setCategories([]));
    }, []);

    useEffect(() => {
        if (!isEdit) return;
        setLoading(true);
        api
            .get(`/products/${id}`)
            .then((res) => setInitialValues(res.data))
            .catch((err) => {
                if (err.response?.status === 404) setNotFound(true);
                else setFormError("Không tải được dữ liệu sản phẩm");
            })
            .finally(() => setLoading(false));
    }, [id, isEdit]);

    const handleSubmit = async (payload) => {
        if (saving) return;
        setSaving(true);
        setFormError("");
        setServerErrors({});
        try {
            if (isEdit) await api.put(`/products/${id}`, payload);
            else await api.post("/products", payload);
            showToast(isEdit ? "Đã cập nhật sản phẩm" : "Đã thêm sản phẩm");
            navigate("/products");
        } catch (err) {
            if (err.response?.status === 409) {
                setServerErrors({ sku: err.response.data?.message || "SKU đã tồn tại" });
            } else if (err.response?.status === 400 && err.response?.data?.field) {
                setServerErrors({
                    [err.response.data.field]: err.response.data?.message || "Dữ liệu không hợp lệ",
                });
            } else {
                setFormError(err.response?.data?.message || "Có lỗi xảy ra, vui lòng thử lại");
            }
        } finally {
            setSaving(false);
        }
    };

    return (
        <>
            <header className="header-bna">BookNest Admin</header>
            <main className="table-main">
                <div className="table-header">
                    <h2>{isEdit ? "Sửa sản phẩm" : "Thêm sản phẩm"}</h2>
                </div>

                {loading ? (
                    <p>Đang tải...</p>
                ) : notFound ? (
                    <p>Không tìm thấy sản phẩm</p>
                ) : (
                    <>
                        {formError && (
                            <div className="form-error" data-testid="form-error">
                                {formError}
                            </div>
                        )}
                        <ProductForm
                            initialValues={initialValues}
                            categories={categories}
                            saving={saving}
                            serverErrors={serverErrors}
                            onSubmit={handleSubmit}
                            onCancel={() => navigate("/products")}
                        />
                    </>
                )}
            </main>
        </>
    );
};

export default ProductFormPage;
