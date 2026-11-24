import {formatDateTime} from "../../../utils/dateUtils";
import {formatMoney} from "../../../utils/settings";

const getReceiptType = (type) => {
    if (type === "debt") return "Thu công nợ khách hàng";
    if (type === "other") return "Thu khác";
    return type || "—";
};

function InfoItem({ label, value, className = "" }) {
    return (
        <div className={className}>
            <div className="text-muted small mb-1">{label}</div>
            <div className="fw-semibold">{value || "—"}</div>
        </div>
    );
}

function ReceiptsDetail({ item }) {
    console.log("ReceiptsDetail item:", item);
    if (!item) {
        return (
            <div className="text-muted text-center py-4">
                Không có dữ liệu phiếu thu.
            </div>
        );
    }

    const cashAmount = Number(item.cash_amount || 0);
    const bankAmount = Number(item.bank_amount || 0);
    const totalAmount = Number(
        item.total_amount ?? cashAmount + bankAmount
    );
    
    return (
        <div className="receipt-detail">
            <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 border-bottom pb-1 mb-1">
                <div>
                    <div className="text-muted small fw-semibold mb-1">
                        MÃ PHIẾU THU
                    </div>
                    <h5 className="mb-0">{item.code || "—"}</h5>
                </div>
                <div className="text-end">
                    <span className="badge bg-light text-secondary border">
                        {item.status_label || "Phiếu thu"}
                    </span>
                </div>
            </div>

            <div className="mb-3">
                <div className="text-uppercase text-muted small fw-semibold mb-1">
                    Thông tin phiếu thu
                </div>
                <div className="row g-3">
                    <InfoItem
                        className="col-6 col-md-6"
                        label="Ngày thu"
                        value={formatDateTime(item.created_at)}
                    />
                    <InfoItem
                        className="col-6 col-md-6"
                        label="Loại phiếu thu"
                        value={getReceiptType(item.types)}
                    />
                    <InfoItem
                        className="col-12"
                        label="Khách hàng"
                        value={item.customer_name || (item.types === "other" ? "Thu khác / không gắn khách hàng" : "—")}
                    />
                    <InfoItem
                        className="col-12 col-md-6"
                        label="Số điện thoại"
                        value={item.customer_phone}
                    />
                    <InfoItem
                        className="col-12 col-md-6"
                        label="Địa chỉ"
                        value={item.customer_address}
                    />
                </div>
            </div>

            <div className="border-top pt-2 mb-2">
                <div className="text-uppercase text-muted small fw-semibold mb-3">
                    Thông tin thanh toán
                </div>

                <div className="rounded-3 p-1 mb-1" style={{ background: "#f4f8ff" }}>
                    <div className="small text-muted mb-1">TỔNG SỐ TIỀN ĐÃ THU</div>
                    <div className="fs-3 fw-bold text-primary">
                        {formatMoney(totalAmount)}
                    </div>
                </div>

                <div className="row g-3">
                    <InfoItem
                        className="col-6"
                        label="Tiền mặt"
                        value={formatMoney(cashAmount)}
                    />
                    <InfoItem
                        className="col-6"
                        label="Chuyển khoản"
                        value={formatMoney(bankAmount)}
                    />
                </div>
            </div>

            <div className="border-top pt-3">
                <div className="text-uppercase text-muted small fw-semibold mb-2">
                    Ghi chú
                </div>
                <div className="rounded-3 border p-3" style={{ minHeight: 56, whiteSpace: "pre-wrap" }}>
                    {item.note || "Không có ghi chú."}
                </div>
            </div>
        </div>
    );
}

export default ReceiptsDetail;