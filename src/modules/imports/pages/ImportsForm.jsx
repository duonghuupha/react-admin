import "../import.css";

import { useState } from "react";
import useImports from "../hooks/useImports";
import {useToast} from "../../../context/ToastContext";

function ImportsForm(){
    const {imports, loading, page, pageSize, total, keyword, setPage, setPageSize, setKeyword, reload, comboManu, comboProduct, createImportApi, updateImportApi, deleteImportApi} = useImports();
    const {toast} = useToast();
    const [products, setProducts] = useState([]);

    return (
        <div className="container-fluid">
            <div className="row">
                {/*Left column*/}
                <div className="col-md-9 border-end">
                    <div className="d-flex align-items-center mb-3">
                        <h5 className="me-3">Nhập hàng</h5>
                        <input className="form-control me-2" placeholder="Tìm hàng hóa theo mã hoặc tên"/>
                        <button className="btn btn-light">
                            <i className="bi bi-plus"></i>
                        </button>
                    </div>
                    {/*Table*/}
                    <div className="table-responsive">
                        <table className="table table-bordered">
                            <thead className="table-right">
                                <tr>
                                    <th className="text-center">STT</th>
                                    <th className="text-center">Mã hàng hóa</th>
                                    <th>Tên hàng hóa</th>
                                    <th className="text-center">Đơn vị tính</th>
                                    <th className="text-center">Số lượng</th>
                                    <th className="text-right">Đơn giá</th>
                                    <th className="text-right">Thành tiền</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.length === 0 &&(
                                    <tr>
                                        <td colSpan="8" className="text-center py-5">Không có hàng hóa nào</td>
                                    </tr>
                                )}
                                {products.map((product, index) => (
                                    <tr key={index}>
                                        <td className="text-center">{index + 1}</td>
                                        <td>{product.code}</td>
                                        <td>{product.name}</td>
                                        <td className="text-center">{product.unit}</td>
                                        <td className="text-center">{product.quantity}</td>
                                        <td className="text-right">{product.price}</td>
                                        <td className="text-right">{product.total}</td>
                                        <td>
                                            <button className="btn btn-sm btn-danger">
                                                <i className="bi bi-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                {/*Right column*/}
                <div className="col-md-3">
                    <div className="p-3">
                        <div className="mb-3">
                            <label className="form-label">Nhà cung cấp</label>
                            <input
                                className="form-control"
                                placeholder="Tìm nhà cung cấp"
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Mã phiếu nhập</label>
                            <input className="form-control"/>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Trạng thái</label>
                            <select className="form-select">
                                <option>Phiếu tạm</option>
                                <option>Hoàn tất</option>
                            </select>
                        </div>
                        <hr/>
                        <div className="d-flex justify-content-between mb-2">
                            <span>Tổng tiền hàng</span>
                            <span>0</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                            <span>Giảm giá</span>
                            <span>0</span>
                        </div>
                        <div className="d-flex justify-content-between mb-3 fw-bold">
                            <span>Cần trả NCC</span>
                            <span>0</span>
                        </div>
                        <textarea
                            className="form-control mb-3"
                            placeholder="Ghi chú"
                        />
                        <div className="d-grid gap-2">
                            <button className="btn btn-primary">
                                Lưu tạm
                            </button>
                            <button className="btn btn-success">
                                Hoàn tất
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ImportsForm;