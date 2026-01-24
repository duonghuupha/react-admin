import "../products.css";
import { useEffect, useState } from "react";
import { useProducts } from "../hooks/useProducts";
import Pagination from "../../../common/Pagination"
import Modal from "../../../common/Modal";
import ProductsForm from './ProductsForm';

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

    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [formData, setFormData] = useState(null);

    const openCreate = () => {
        setEditing(null);
        setOpen(true);
    }

    const openEdit = (products) => {
        setEditing(products);
        setOpen(true);
    }

    const handleSubmit = (data) => {
        if (editing){
            console.log('update', data);
        }else{
            console.log('Create', data);
        }
        setOpen(false);
    }


    return(
        <div className="module-page">

            {/* ===== HEADER ===== */}
            <div className="module-header">
                <h2 className="module-title">Danh sách sản phẩm</h2>
                <div className="module-actions">
                    <input type="text" placeholder="Tìm kiếm sản phẩm ..." value={keyword} onChange={(e) => {
                        setPage(1); setKeyword(e.target.value);
                    }}/>
                    <button className="btn-primary" onClick={openCreate}>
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
                            {loading && (
                                <tr>
                                    <td colSpan={6} style={{textAlign: 'center'}}>
                                        Đang tải dữ liệu ...
                                    </td>
                                </tr>
                            )}

                            {!loading && products.length === 0 && (
                                <tr>
                                    <td colSpan={6} style={{textAlign: 'center'}}>
                                        Không có dữ liệu
                                    </td>
                                </tr>
                            )}

                            {!loading && products.map((item, index) =>(
                                <tr key={item.id}>
                                    <td className="text-center">{(index + 1)}</td>
                                    <td className="">{item.name}</td>
                                    <td className="text-right">{item.price.toLocaleString()}</td>
                                    <td className="text-center">{item.stock}</td>
                                    <td className="text-center">{item.status}</td>
                                    <td className="text-center">
                                        <button className="btn btn-edit">Sửa</button>
                                        <button className="btn btn-delete">Xóa</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="table-footer">
                    <Pagination
                        page={page}
                        pageSize={pageSize}
                        total={total}
                        onPageChange={(p) => setPage(p)}
                        onPageSizeChange={(size) => {
                            setPageSize(size);
                            setPage(1);
                        }}
                    />
                </div>
            </div>

            {/* ===== CARD LIST (MOBILE) ===== */}
            <div className="mobile-list">
                {products.map((item, index) => (
                    <div className="product-card" key={item.id}>
                        <div className="card-row">
                            <span className="label">Tên</span>
                            <span className="value">{item.name}</span>
                        </div>

                        <div className="card-row">
                            <span className="label">Giá</span>
                            <span className="value">{item.price.toLocaleString()}</span>
                        </div>

                        <div className="card-row">
                            <span className="label">Tồn kho</span>
                            <span className="value">{item.stock}</span>
                        </div>

                        <div className="card-row">
                            <span className="label">Trạng thái</span>
                            <span className="value">{item.status}</span>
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
                <Pagination
                    page={page}
                    pageSize={pageSize}
                    total={total}
                    onPageChange={(p) => setPage(p)}
                    onPageSizeChange={(size) => {
                        setPageSize(size);
                        setPage(1);
                    }}
                />
            </div>
            <Modal
                open={open}
                title={editing ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}
                onClose={() => setOpen(false)}
                footer={
                    <>
                        <button className="btn btn-secondary" onClick={() => setOpen(false)}>
                            Hủy
                        </button>
                        <button className="btn btn-primary" onClick={handleSubmit}>
                            Lưu
                        </button>
                    </>
                }   
            >
                <ProductsForm
                    data={editing}
                    onChange={setFormData}
                />
            </Modal>
        </div>
    );
}

export default ProductsPage;
