import React from "react";
import ProductRow from "./ProductRow";

const ProductTable = () => {
    return (
        <>
            <header className="header-bna">BookNest Admin</header>
            <main className="table-main">
                <div className="table-header">
                    <h2>Sản phẩm</h2>
                    <button>Thêm sản phẩm</button>
                </div>
                <table className="table-table">
                    <thead>
                        <tr>
                            <th>Tên</th>
                            <th>SKU</th>
                            <th>Danh mục</th>
                            <th>Giá</th>
                            <th>Tồn kho</th>
                            <th>Trạng thái</th>
                            <th>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        <ProductRow />
                        <ProductRow />
                        <ProductRow stock={0} status={false} />
                        <ProductRow />
                    </tbody>
                </table>
            </main>
        </>
    );
};

export default ProductTable;
