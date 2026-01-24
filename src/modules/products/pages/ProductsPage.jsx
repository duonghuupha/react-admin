import "../products.css";
import { useEffect, useState } from "react";
import { useProducts } from "../hooks/useProducts";
import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";
import Modal from "../../../common/Modal";
import ProductsForm from './ProductsForm';

function ProductsPage(){
    const { products, loading, page, pageSize, total, keyword, setPage, setPageSize, setKeyword, } = useProducts();
    const totalPage = Math.ceil(total/pageSize);
    const from  = (page - 1) * pageSize + 1;
    const to = Math.min(page * pageSize, total);

    const productColumns = [
        {key: "_index", title: "#", width: "5%"},
        {key: "name", title: "Tên sản phẩm", width: "30%"},
        {key: "price", title: "Giá", width: "15%"},
        {key: "stock", title: "Tồn kho", width: "15%"},
        {key: "status", title: "Trạng thái", width: "20%"},
        {key: "action", title: "Thao tác", width: "20%"}
    ]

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
                <DataTable
                    columns={productColumns}
                    data={products}
                    loadding={loading}
                    renderRow={(item, index) => (
                        <>
                            <td className="text-center">
                                {(page - 1) * pageSize + index + 1}
                            </td>
                            <td>{item.name}</td>
                            <td className="text-right">{item.price.toLocaleString()}</td>
                            <td className="text-center">{item.stock}</td>
                            <td className="text-center">{item.status}</td>
                            <td className="text-center">
                                <button className="btn btn-success" onClick={() => openEdit(item)}>Sửa</button>
                                <button className="btn btn-danger">Xóa</button>
                            </td>
                        </>
                    )}
                    pagination={
                        <Pagination
                            page={page}
                            pageSize={pageSize}
                            total={total}
                            onPageChange={setPage}
                            onPageSizeChange={setPageSize}
                        />
                    }
                />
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
