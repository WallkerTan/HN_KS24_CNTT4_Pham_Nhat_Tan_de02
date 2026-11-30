import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../api/axiosClient";
import ProductTable from "../components/ProductTable";
import ConfirmDialog from "../components/ConfirmDialog";
import { useToast } from "../context/ToastContext";
import useProductSearch from "../hooks/useProductSearch";
import useDebounce from "../hooks/useDebounce";

const LIMIT = 8;

const parsePositivePage = (raw) => {
    const num = Number(raw);
    return Number.isInteger(num) && num >= 1 ? num : 1;
};

const Page1 = () => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const { showToast } = useToast();

    const urlQ = searchParams.get("q") ?? "";
    const urlCategory = searchParams.get("category") ?? "";
    const urlStatus = searchParams.get("status") ?? "";
    const urlPage = parsePositivePage(searchParams.get("page"));

    const [searchInput, setSearchInput] = useState(urlQ);
    const debouncedSearch = useDebounce(searchInput, 500);

    const [categories, setCategories] = useState([]);
    const [reloadTick, setReloadTick] = useState(0);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);

    // Tải danh sách danh mục từ API
    useEffect(() => {
        api
            .get("/categories")
            .then((res) => setCategories(res.data ?? []))
            .catch(() => setCategories([]));
    }, []);

    // Đồng bộ ô tìm kiếm khi URL thay đổi (mở thẳng URL hoặc bấm Back/Forward)
    useEffect(() => {
        setSearchInput(urlQ);
    }, [urlQ]);

    // Cập nhật URL khi người dùng ngừng gõ 500ms
    useEffect(() => {
        if (debouncedSearch !== searchInput) return;
        const normalized = debouncedSearch.trim();
        if (normalized === urlQ) return;

        const next = {};
        if (normalized) next.q = normalized;
        if (urlCategory) next.category = urlCategory;
        if (urlStatus) next.status = urlStatus;
        next.page = "1";
        setSearchParams(next);
    }, [debouncedSearch, searchInput, urlQ, urlCategory, urlStatus, setSearchParams]);

    const { data: products, total, loading, error } = useProductSearch(
        {
            q: urlQ,
            category: urlCategory,
            status: urlStatus,
            page: urlPage,
            limit: LIMIT,
        },
        reloadTick
    );

    const totalPages = Math.max(1, Math.ceil(total / LIMIT));

    // Xử lý trường hợp biên: page trên URL vượt quá tổng số trang thực tế
    useEffect(() => {
        if (!loading && !error && total > 0 && urlPage > totalPages) {
            const next = {};
            if (urlQ) next.q = urlQ;
            if (urlCategory) next.category = urlCategory;
            if (urlStatus) next.status = urlStatus;
            next.page = String(totalPages);
            setSearchParams(next, { replace: true });
        }
    }, [loading, error, total, urlPage, totalPages, urlQ, urlCategory, urlStatus, setSearchParams]);

    const categoryMap = {};
    for (const c of categories) {
        categoryMap[c.id] = c.name;
    }

    const updateFilters = ({ q = urlQ, category = urlCategory, status = urlStatus, page = 1 }) => {
        const next = {};
        if (q) next.q = q;
        if (category) next.category = category;
        if (status) next.status = status;
        next.page = String(page);
        setSearchParams(next);
    };

    const handleCategoryChange = (e) => {
        updateFilters({ category: e.target.value, page: 1 });
    };

    const handleStatusChange = (e) => {
        updateFilters({ status: e.target.value, page: 1 });
    };

    const handlePageChange = (nextPage) => {
        if (nextPage < 1 || nextPage > totalPages) return;
        updateFilters({ page: nextPage });
    };

    const handleConfirmDelete = async () => {
        if (!deleteTarget || deleting) return;
        setDeleting(true);
        try {
            await api.delete(`/products/${deleteTarget.id}`);
            setDeleteTarget(null);
            showToast("Đã xoá sản phẩm");
            setReloadTick((t) => t + 1);
        } catch (err) {
            showToast(err.response?.data?.message || "Không thể xoá sản phẩm");
        } finally {
            setDeleting(false);
        }
    };

    return (
        <>
            <header className="header-bna">BookNest Admin</header>
            <main className="table-main">
                <div className="table-header">
                    <h1>Sản phẩm</h1>
                    <button
                        type="button"
                        data-testid="add-button"
                        onClick={() => navigate("/products/new")}
                    >
                        Thêm sản phẩm
                    </button>
                </div>

                <div className="filter-bar">
                    <input
                        type="text"
                        className="search-input"
                        data-testid="search-input"
                        placeholder="Tìm theo tên hoặc SKU..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                    />
                    <select
                        className="filter-select"
                        data-testid="category-filter"
                        value={urlCategory}
                        onChange={handleCategoryChange}
                    >
                        <option value="">Tất cả</option>
                        {categories.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.name}
                            </option>
                        ))}
                    </select>
                    <select
                        className="filter-select"
                        data-testid="status-filter"
                        value={urlStatus}
                        onChange={handleStatusChange}
                    >
                        <option value="">Tất cả</option>
                        <option value="active">Đang phát hành</option>
                        <option value="inactive">Ngừng phát hành</option>
                    </select>
                </div>

                {loading && (
                    <div className="state-box" data-testid="loading">
                        Đang tải dữ liệu...
                    </div>
                )}

                {!loading && error && (
                    <div className="state-box state-error" data-testid="error-message">
                        <span>{error}</span>
                        <button
                            type="button"
                            className="btn-retry"
                            data-testid="retry-button"
                            onClick={() => setReloadTick((t) => t + 1)}
                        >
                            Thử lại
                        </button>
                    </div>
                )}

                {!loading && !error && products.length === 0 && (
                    <div className="state-box" data-testid="empty-state">
                        Không có sản phẩm nào
                    </div>
                )}

                {!loading && !error && products.length > 0 && (
                    <>
                        <ProductTable
                            products={products}
                            categoryMap={categoryMap}
                            onEdit={(id) => navigate(`/products/${id}/edit`)}
                            onDelete={(product) => setDeleteTarget(product)}
                        />
                        <div className="pagination" data-testid="pagination">
                            <button
                                type="button"
                                className="btn-page"
                                data-testid="page-prev"
                                disabled={urlPage <= 1}
                                onClick={() => handlePageChange(urlPage - 1)}
                            >
                                Trước
                            </button>
                            <span className="page-current" data-testid="page-current">
                                {`${urlPage} / ${totalPages}`}
                            </span>
                            <button
                                type="button"
                                className="btn-page"
                                data-testid="page-next"
                                disabled={urlPage >= totalPages}
                                onClick={() => handlePageChange(urlPage + 1)}
                            >
                                Sau
                            </button>
                        </div>
                    </>
                )}
            </main>

            <ConfirmDialog
                open={Boolean(deleteTarget)}
                message={
                    deleteTarget
                        ? `Bạn có chắc muốn xoá "${deleteTarget.name}" (${deleteTarget.sku})?`
                        : ""
                }
                loading={deleting}
                onCancel={() => setDeleteTarget(null)}
                onConfirm={handleConfirmDelete}
            />
        </>
    );
};

export default Page1;
