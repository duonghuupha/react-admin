import Modal from "../../../common/Modal";

function SellersDetailDialog ({open, onClose, header = {}, items = [], payment = []}){
    const handlePrintBill = (id) => {
        window.open (`sellers/print-bill/${id}`, "_blank", "noopener, noreferrer");
    }
     return (
        <Modal
            open={open}
            title="Chi tiết hóa đơn"
            onClose={onClose}
            footer={
                <>
                    <button className="btn btn-danger" onClick={onClose}>
                        <i className="bi bi-x-lg"></i> Đóng
                    </button>
                    <button className="btn btn-primary" onClick={() => handlePrintBill(header.id)}>
                        <i className="bi bi-printer"></i> In hóa đơn
                    </button>
                </>
            }
            width="1000px"
            bodyClassName="no-scroll"
        >
            <div className="seller-detail-dialog">
                <div className="seller-dialog-header">
                    <div className="row mb-3">
                        <div className="col-md-3">
                            <strong>Mã hóa đơn:</strong><br/>
                            {header.code}
                        </div>
                        <div className="col-md-3">
                            <strong>Ngày bán hàng:</strong><br/>
                            {header.created_at}
                        </div>
                        <div className="col-md-6">
                            <strong>Khách hàng:</strong><br/>
                            {header.customer_name} - {header.customer_phone}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <div className="col-md-12">
                            <strong>Ghi chú</strong>
                            <div>
                                {header.note || "Không có"}
                            </div>
                        </div>
                    </div>  
                </div>
                <hr/>
                <div className="seller-detail-table">
                    <table className="table table-bordered table-hover align-middle">
                        <thead className="table-light">
                            <tr>
                                <th width="60" className="text-center">STT</th>
                                <th className="text-center">Mã SP</th>
                                <th>Tên sản phẩm</th>
                                <th width="80" className="text-center">ĐVT</th>
                                <th width="80" className="text-center">SL</th>
                                <th width="140"className="text-right">Đơn giá</th>
                                <th width="120"className="text-right">Giảm giá</th>
                                <th width="160" className="text-right">Thành tiền</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.length === 0 &&
                                <tr>
                                    <td colSpan={8} className="text-center">
                                        Không có dữ liệu
                                    </td>
                                </tr>
                            }
                            {items.map((item, index) => {
                                    const total =
                                        Number(item.qty || 0) *
                                        Number(item.price || 0);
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
                                            <td className="text-end">
                                                {Number(item.discount || 0).toLocaleString("vi-VN")}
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
                <div className="text-end seller-summary">
                    <span className="fw-bold">
                        Tổng tiền sản phẩm :
                        <span className="text-success ms-2">
                            {header.total_amount?.toLocaleString("vi-VN")} đ
                        </span>
                    </span>
                    <br/>
                    <span className="fw-bold">
                        Giảm giá :
                        <span className="text-success ms-2">
                            {header.discount_amount?.toLocaleString("vi-VN")} đ
                        </span>
                    </span>
                    <br/>
                    <span className="fw-bold">
                        Tổng tiền sau giảm :
                        <span className="text-success ms-2">
                            {header.final_amount?.toLocaleString("vi-VN")} đ
                        </span>
                    </span>
                    <br/>
                    <span className="fw-bold">
                        Khách đã thanh toán :
                        <span className="text-success ms-2">
                            {header.paid_amount?.toLocaleString("vi-VN")} đ
                        </span>
                    </span>
                    {payment?.length > 0 && (
                        <div className="payment-detail ms-2">
                            {payment.map((item, index) => (
                                <div key={index}>
                                    {item.method === "cash" ? "Tiền mặt" : "Chuyển khoản"} : 
                                    <span className="text-primary ms-2 fw-bold">
                                        {item.amount?.toLocaleString("vi-VN")} đ
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                    <span className="fw-bold">
                        Khách nợ lại :
                        <span className="text-danger ms-2">
                            {header.debt_amount?.toLocaleString("vi-VN")} đ
                        </span>
                    </span>
                </div>
            </div>
        </Modal>
     );
}

export default SellersDetailDialog;