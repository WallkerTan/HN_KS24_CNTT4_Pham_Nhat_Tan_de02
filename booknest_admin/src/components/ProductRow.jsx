import React from "react";

const ProductRow = ({
    productName = "Vũ Động Càn khôn P7",
    sku = "KN-0001",
    category = "Huyền huyễn",
    price = 300000,
    stock = 3,
    status = Boolean ? "Đang phát hành" : "Ngừng phát hành",
}) => {
    return (
        <tr>
            <td className="col-1">{productName}</td>
            <td className="col-2">{sku}</td>
            <td className="col-3">{category}</td>
            <td className="col-4">{price}</td>
            <td className={`col-5 ${stock == 0 ? "out-of-stock" : ""}`}>
                {stock == 0 ? "Hết hàng" : stock}
            </td>
            <td className={`col-6 ${status == false ? "not-available" : ""}`}>
                <div>{status == true ? "Đang phát hành" : "Ngừng phát hành"}</div>
            </td>
            <td className="col-7">
                <button className="btn-update">Sửa</button>
                <button className="btn-delete">xóa</button>
            </td>
        </tr>
    );
};

export default ProductRow;
