import { formatMoney, formatDateTime } from "../utils/previewUtils";

function SellerPreview({ details }) {
    return (
        <div className="preview-content">
            <div className="preview-info">
                <div>
                    <label>Ngày giao dịch</label>
                    <strong>{formatDateTime(details.date)}</strong>
                </div>
                <div>
                    <label>Trạng thái</label>
                    <strong className={Number(details.debt) > 0 ? "preview-debt" : "preview-paid"}>
                        {details.status || "—"}
                    </strong>
                </div>
            </div>
            <h5>Chi tiết hàng hóa</h5>
            <div className="preview-items">
                {(details.items || []).map((item, index) => (
                    <div className="preview-item" key={item.id || index}>
                        <div>
                            <strong>{item.name}</strong>
                            <small>{item.quantity} {item.unit || ""}</small>
                        </div>
                        <b>{formatMoney(Number(item.price || 0) * Number(item.quantity || 0))}</b>
                    </div>
                ))}
                {(!details.items || details.items.length === 0) && (
                    <div className="preview-muted">Chưa có dữ liệu hàng hóa.</div>
                )}
            </div>
            <div className="preview-totals">
                <div>
                    <span>Tổng tiền</span>
                    <b>{formatMoney(details.total)}</b>
                </div>
                <div>
                    <span>Đã thanh toán</span>
                    <b>{formatMoney(details.paid)}</b>
                </div>
                <div className="preview-total-debt">
                    <span>Còn phải thu</span>
                    <strong>{formatMoney(details.debt)}</strong>
                </div>
            </div>
            <div className="preview-demo-note">Dữ liệu minh họa</div>
        </div>
    );
}

export default SellerPreview;
