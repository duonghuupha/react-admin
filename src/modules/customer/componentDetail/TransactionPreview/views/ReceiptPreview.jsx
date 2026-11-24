import { formatMoney, formatDateTime } from "../utils/previewUtils";

function ReceiptPreview({ details }) {
    return (
        <div className="preview-content">
            <div className="preview-info">
                <div>
                    <label>Ngày giao dịch</label>
                    <strong>{formatDateTime(details.created_at)}</strong>
                </div>
            </div>
            <div className="preview-receipt">
                <div>
                    <label>Số tiền thu</label>
                    <strong>{formatMoney(details.amount)}</strong>
                </div>
                <div>
                    <label>Tiền mặt</label>
                    <b>{formatMoney(details.cash_amount)}</b>
                </div>
                <div>
                    <label>Chuyển khoản</label>
                    <b>{formatMoney(details.bank_amount)}</b>
                </div>
                <div>
                    <label>Ghi chú</label>
                    <b>{details.note || "—"}</b>
                </div>
            </div>
        </div>
    );
}

export default ReceiptPreview;
