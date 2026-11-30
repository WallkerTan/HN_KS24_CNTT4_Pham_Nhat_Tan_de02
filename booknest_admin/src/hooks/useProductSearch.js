import { useEffect, useState } from "react";
import axios from "axios";
import api from "../api/axiosClient.js";

/**
 * Tải danh sách sản phẩm theo từ khoá, danh mục, trạng thái và trang.
 * Tự động huỷ request cũ bằng AbortController khi tham số thay đổi.
 */
export default function useProductSearch(params = {}, reloadTick = 0) {
    const [data, setData] = useState([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const q = params.q ?? "";
    const category = params.category ?? "";
    const status = params.status ?? "";
    const page = params.page ?? 1;
    const limit = params.limit ?? 8;

    useEffect(() => {
        const controller = new AbortController();

        async function load() {
            setLoading(true);
            setError(null);
            try {
                const queryParams = { page, limit };
                if (q) queryParams.q = q;
                if (category) queryParams.category = category;
                if (status) queryParams.status = status;

                const res = await api.get("/products", {
                    params: queryParams,
                    signal: controller.signal,
                });

                if (controller.signal.aborted) return;
                setData(res.data?.data ?? []);
                setTotal(res.data?.total ?? 0);
            } catch (err) {
                if (axios.isCancel(err) || err.name === "CanceledError" || controller.signal.aborted) {
                    return;
                }
                setError(err.response?.data?.message || err.message || "Không thể tải danh sách sản phẩm");
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        load();

        return () => {
            controller.abort();
        };
    }, [q, category, status, page, limit, reloadTick]);

    return { data, total, loading, error };
}
