import Modal from "../../../common/Modal";

function ImportDetailDialog({open, onClose, data}) {
    const header = data?.header || {};
    const items = data?.items || [];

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
        >
            <>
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
                        <strong>Trạng thái:</strong><br />
                        {header.status == 2 ? "Hoàn tất" : "Phiếu tạm"}
                    </div>
                </div>
                <div className="row mb-3">
                    <div className="col-md-6">
                        <strong>Nhà cung cấp</strong>
                        <div>
                            {header.supplier_name}
                        </div>
                    </div>
                    <div className="col-md-6">
                        <strong>Ghi chú</strong>
                        <div>
                            {header.ghi_chu || "-"}
                        </div>
                    </div>
                </div>
                <hr />
                <div className="table-responsive">
                    <table className="table table-bordered table-hover align-middle">
                        <thead className="table-light">
                            <tr>
                                <th width="60">STT</th>
                                <th>Mã SP</th>
                                <th>Tên sản phẩm</th>
                                <th width="80">ĐVT</th>
                                <th width="80">SL</th>
                                <th width="140">Giá nhập</th>
                                <th width="140">Giá bán</th>
                                <th width="160">Thành tiền</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.length === 0 &&
                                <tr>
                                    <td colSpan="8" className="text-center">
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
                                            <td>{index + 1}</td>
                                            <td>{item.product_code}</td>
                                            <td>{item.product_name}</td>
                                            <td>{item.unit_name}</td>
                                            <td className="text-end">{item.qty}</td>
                                            <td className="text-end">
                                                {Number(item.imp_price || 0).toLocaleString("vi-VN")}
                                            </td>
                                            <td className="text-end">
                                                {Number(item.exp_price || 0).toLocaleString("vi-VN")}
                                            </td>
                                            <td className="text-end fw-bold">
                                                {total.toLocaleString("vi-VN")}
                                            </td>
                                        </tr>
                                    );
                                })
                            }
                        </tbody>
                    </table>
                </div>
                <div className="text-end mt-3">
                    <span className="fw-bold">
                        Tổng tiền :
                        <span className="text-danger ms-2">
                            {header.total_amount?.toLocaleString('vi-VN')} đ
                        </span>
                    </span>
                </div>
            </>
        </Modal>
    );
}

export default ImportDetailDialog;