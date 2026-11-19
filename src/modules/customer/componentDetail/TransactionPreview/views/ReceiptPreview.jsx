import { formatMoney, formatDateTime } from "../utils/previewUtils";

function ReceiptPreview({ details }) {
    return (
        <div className="preview-content">
            <div className="preview-info">
                <div>
                    <label>Ngày giao dịch</label>
                    <strong>{formatDateTime(details.date)}</strong>
                </div>
            </div>
            <div className="preview-receipt">
                <div>
                    <label>Số tiền thu</label>
                    <strong>{formatMoney(details.amount)}</strong>
                </div>
                <div>
                    <label>Hình thức thanh toán</label>
                    <b>{details.method || "—"}</b>
                </div>
                <div>
                    <label>Ghi chú</label>
                    <b>{details.note || "—"}</b>
                </div>
            </div>
            <div className="preview-demo-note">Dữ liệu minh họa</div>
        </div>
    );
}

export default ReceiptPreview;
