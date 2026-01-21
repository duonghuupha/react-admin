import "../products.css";

function ProductsPage(){
    return(
        <div className="module-page">
            <div className="module-header">
                <h2 className="moudle-title">Danh sách sản phẩm</h2>
                <div className="module-actions">
                    <input type="text" placeholder="Tìm kiếm sản phẩm ..."/>
                    <button className="btn-primary">
                        <i className="bi bi-plus"></i>
                        Thêm mới
                    </button>
                </div>
            </div>

            <div className="module-table">
                <div className="table-header">
                    <table>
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
                        <tbody>
                            {Array.from({length: 20}).map((_, i) =>(
                                <tr key={i}>
                                    <td>{i + 1}</td>
                                    <td>Sản phẩm {i}</td>
                                    <td>100.000</td>
                                    <td>{i}</td>
                                    <td>Còn hàng</td>
                                    <td>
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
        </div>
    );
}

export default ProductsPage;