import React from "react";
import { categoryNames } from "../data/sample";

const formatPrice = (price) => {
    const num = Number(price);
    if (Number.isNaN(num)) return "";
    return `${new Intl.NumberFormat("vi-VN").format(num)} ₫`;
};

const ProductRow = ({ product, categoryMap = {}, onEdit, onDelete }) => {
    if (!product) return null;

    const categoryLabel =
        categoryMap[product.category] ?? categoryNames[product.category] ?? product.category;
    const isOutOfStock = Number(product.stock) === 0;
    const isActive = product.status === "active";

    return (
        <tr data-testid="product-row">
            <td className="col-1">{product.name}</td>
            <td className="col-2">{product.sku}</td>
            <td className="col-3">{categoryLabel}</td>
            <td className="col-4">{formatPrice(product.price)}</td>
            <td className={`col-5 ${isOutOfStock ? "out-of-stock" : ""}`}>
                {isOutOfStock ? "Hết sách" : product.stock}
            </td>
            <td className={`col-6 ${!isActive ? "not-available" : ""}`}>
                <div data-testid="product-status">
                    {isActive ? "Đang phát hành" : "Ngừng phát hành"}
                </div>
            </td>
            <td className="col-7">
                <button
                    type="button"
                    className="btn-update"
                    data-testid="edit-button"
                    onClick={() => onEdit && onEdit(product.id)}
                >
                    Sửa
                </button>
                <button
                    type="button"
                    className="btn-delete"
                    data-testid="delete-button"
                    onClick={() => onDelete && onDelete(product)}
                >
                    Xoá
                </button>
            </td>
        </tr>
    );
};

export default ProductRow;
