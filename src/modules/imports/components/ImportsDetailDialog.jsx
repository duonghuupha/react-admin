import Modal from "../../../common/Modal";

function ImportDetailDialog({open, onClose, header = {}, items = []}) {
    return (
        <Modal
            open={open}
            title="Chi tiết phiếu nhập"
            onClose={onClose}
            footer={
                <button className="btn btn-secondary" onClick={onClose}>
                    Đóng
                </button>
            }
            width="1000px"
            bodyClassName="no-scroll"
        >
            <div className="import-detail-dialog">
                <div className="import-dialog-header">
                    <div className="row mb-3">
                        <div className="col-md-4">
                            <strong>Mã phiếu:</strong><br />
                            {header.code}
                        </div>
                        <div className="col-md-4">
                            <strong>Ngày nhập:</strong><br />
                            {header.created_at}
                        </div>
                        <div className="col-md-4">
                            <strong>Nhà cung cấp</strong>
                            <div>
                                {header.supplier_name}
                            </div>
                        </div>
                    </div>
                    <div className="row mb-3">
                        <div className="col-md-12">
                            <strong>Ghi chú</strong>
                            <div>
                                {header.ghi_chu || "Không có"}
                            </div>
                        </div>
                    </div>  
                </div>
                <hr />
                <div className="import-detail-table">
                    <table className="table table-bordered table-hover align-middle">
                        <thead className="table-light">
                            <tr>
                                <th width="60" className="text-center">STT</th>
                                <th className="text-center">Mã SP</th>
                                <th>Tên sản phẩm</th>
                                <th width="80" className="text-center">ĐVT</th>
                                <th width="80" className="text-center">SL</th>
                                <th width="140"className="text-right">Giá nhập</th>
                                <th width="160" className="text-right">Thành tiền</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.length === 0 &&
                                <tr>
                                    <td colSpan="7" className="text-center">
                                        Không có dữ liệu
                                    </td>
                                </tr>
                            }
                            {items.map((item, index) => {
                                    const total =
                                        Number(item.qty || 0) *
                                        Number(item.imp_price || 0);
                                    return (
                                        <tr key={index}>
                                            <td className="text-center">{index + 1}</td>
                                            <td>{item.product_code}</td>
                                            <td>{item.product_name}</td>
                                            <td className="text-center">{item.unit_name}</td>
                                            <td className="text-center">{item.qty}</td>
                                            <td className="text-end">
                                                {Number(item.price || 0).toLocaleString("vi-VN")}
                                            </td>
                                            <td className="text-end fw-bold">
                                                {item.total.toLocaleString("vi-VN")}
                                            </td>
                                        </tr>
                                    );
                                })
                            }
                        </tbody>
                    </table>
                </div>
                <div className="text-end import-summary">
                    <span className="fw-bold">
                        Tổng tiền :
                        <span className="text-danger ms-2">
                            {header.total_amount?.toLocaleString("vi-VN")} đ
                        </span>
                    </span>
                </div>
            </div>
        </Modal>
    );
}

export default ImportDetailDialog;