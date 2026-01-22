import "../products.css";
import { useProducts } from "../hooks/useProducts";

function ProductsPage(){

    const columns = [
        { key: 'index', width: 60 },
        { key: 'name', width: 300 },
        { key: 'price', width: 120 },
        { key: 'stock', width: 90 },
        { key: 'status', width: 140 },
        { key: 'action', width: 120 },
    ];

    const { products, loading, page, pageSize, total, keyword, setPage, setPageSize, setKeyword, } = useProducts();
    const totalPage = Math.ceil(total/pageSize);
    const from  = (page - 1) * pageSize + 1;
    const to = Math.min(page * pageSize, total);


    return(
        <div className="module-page">

            {/* ===== HEADER ===== */}
            <div className="module-header">
                <h2 className="moudle-title">Danh sách sản phẩm</h2>
                <div className="module-actions">
                    <input type="text" placeholder="Tìm kiếm sản phẩm ..." value={keyword} onChange={(e) => {
                        setPage(1); setKeyword(e.target.value);
                    }}/>
                    <button className="btn-primary">
                        <i className="bi bi-plus"></i>
                        Thêm mới
                    </button>
                </div>
            </div>

            {/* ===== TABLE (DESKTOP) ===== */}
            <div className="module-table desktop-only">
                <div className="table-header">
                    <table>
                        <colgroup>
                            {columns.map(col => (
                            <col key={col.key} style={{ width: col.width }} />
                            ))}
                        </colgroup>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Tên sản phẩm</th>
                                <th>Giá</th>
                                <th>Tồn kho</th>
                                <th>Trạng thái</th>
                                <th width="120">Thao tác</th>
                            </tr>
                        </thead>
                    </table>
                </div>

                <div className="table-body">
                    <table>
                        <colgroup>
                            {columns.map(col => (
                                <col key={col.key} style={{ width: col.width }} />
                            ))}
                        </colgroup>
                        <tbody>
                            {Array.from({length: 20}).map((_, i) =>(
                                <tr key={i}>
                                    <td className="text-center">{i + 1}</td>
                                    <td>Sản phẩm {i}</td>
                                    <td className="text-right">100.000</td>
                                    <td className="text-center">{i}</td>
                                    <td className="text-center">Còn hàng</td>
                                    <td className="text-center">
                                        <button>Sửa</button>
                                        <button>Xóa</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="table-footer">
                    <div className="pagination-center">
                        Trang 1 / 20
                    </div>
                    <div className="pagination-right">
                        Hiển thị 1 - 10 / 200
                    </div>
                </div>
            </div>

            {/* ===== CARD LIST (MOBILE) ===== */}
            <div className="mobile-list">
                {Array.from({length: 20}).map((_, i) => (
                    <div className="product-card" key={i}>
                        <div className="card-row">
                            <span className="label">Tên</span>
                            <span className="value">Sản phẩm {i}</span>
                        </div>

                        <div className="card-row">
                            <span className="label">Giá</span>
                            <span className="value">100.000</span>
                        </div>

                        <div className="card-row">
                            <span className="label">Tồn kho</span>
                            <span className="value">{i}</span>
                        </div>

                        <div className="card-row">
                            <span className="label">Trạng thái</span>
                            <span className="value">Còn hàng</span>
                        </div>

                        <div className="card-actions">
                            <button className="btn-edit">Sửa</button>
                            <button className="btn-delete">Xóa</button>
                        </div>
                    </div>
                ))}
            </div>

            {/* ===== FOOTER (MOBILE PAGINATION) ===== */}
            <div className="module-footer mobile-only">
                <div>Trang 1 / 20</div>
                <div className="info">Hiển thị 1 - 10 / 200</div>
            </div>

        </div>
    );
}

export default ProductsPage;
