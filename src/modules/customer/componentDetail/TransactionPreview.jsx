import { useRef, useState } from "react";
import "../TransactionPreview.css";
import {createPortal} from "react-dom";

const cache = new Map();

const formatMoney = (value) =>
    Number(value || 0).toLocaleString("vi-VN") + " đ";

function getDemoData(transaction) {
    const isSeller = transaction.transaction_type === "seller";
    const total = Number(transaction.incurred_amount || 0);
    const paid = Number(transaction.paid_amount || 0);

    if (isSeller) {
        return {
            type: "seller",
            code: transaction.code,
            customer: transaction.customer_name || "Khách hàng",
            date: transaction.created_at,
            status: total > paid ? "Còn công nợ" : "Đã thanh toán",
            items: [
                {
                    name: "Thức ăn cho chó 3kg",
                    quantity: 1,
                    unit: "Bao",
                    price: total * 0.7
                },
                {
                    name: "Vitamin tổng hợp",
                    quantity: 1,
                    unit: "Hộp",
                    price: total * 0.3
                }
            ],
            total,
            paid,
            debt: total - paid
        };
    }

    return {
        type: "receipt",
        code: transaction.code,
        customer: transaction.customer_name || "Khách hàng",
        date: transaction.created_at,
        amount: paid || total,
        method: "Tiền mặt / Chuyển khoản",
        note: "Thu tiền công nợ khách hàng"
    };
}

function TransactionPreview({ transaction, loadDetails }) {
    const [opened, setOpened] = useState(false);
    const [loading, setLoading] = useState(false);
    const [details, setDetails] = useState(null);
    const [error, setError] = useState("");
    const [position, setPosition] = useState({top: 0, left: 0});

    const timer = useRef(null);
    const triggerRef = useRef(null);
    const type = transaction.transaction_type;
    const cacheKey = `${type}:${transaction.id || transaction.code}`;

    const handleOpen = async () => {
        clearTimeout(timer.current);

        const rect = triggerRef.current.getBoundingClientRect();

        const popupWidth = 390;
        const popupHeight = 480;
        const gap = 10;
        const margin = 12;

        // Ưu tiên hiển thị bên phải
        let left = rect.right + gap;

        // Nếu không đủ chỗ thì chuyển sang trái
        if (left + popupWidth > window.innerWidth - margin) {
            left = rect.left - popupWidth - gap;
        }

        // Trường hợp màn hình quá hẹp
        left = Math.max(
            margin,
            Math.min(left, window.innerWidth - popupWidth - margin)
        );

        // Căn theo chiều dọc với mã giao dịch
        let top = rect.top;

        // Không đủ chỗ phía dưới thì căn đáy popup theo mã
        if (top + popupHeight > window.innerHeight - margin) {
            top = rect.bottom - popupHeight;
        }

        top = Math.max(
            margin,
            Math.min(top, window.innerHeight - popupHeight - margin)
        );

        setPosition({ top, left });
        setOpened(true);

        if (cache.has(cacheKey)) {
            setDetails(cache.get(cacheKey));
            return;
        }

        setLoading(true);
        setError("");

        try {
            const result = loadDetails ? await loadDetails(transaction) : getDemoData(transaction);
            cache.set(cacheKey, result);
            setDetails(result);
        } catch (err) {
            setError(err.message || "Không tải được dữ liệu");
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        timer.current = setTimeout(() => setOpened(false), 180);
    };

    const dateText = (value) => {
        if (!value) return "—";
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? value : date.toLocaleString("vi-VN");
    };

    return (
        <span className="transaction-preview-wrapper" ref={triggerRef} onMouseEnter={handleOpen} onMouseLeave={handleClose}>
            <span className="transaction-preview-code">
                {transaction.code}
            </span>
            {opened && createPortal(
                <div className="transaction-preview-popup"
                    style={{
                        position: "fixed",
                        top: position.top,
                        left: position.left
                    }}
                    onMouseEnter={() => clearTimeout(timer.current)}
                    onMouseLeave={handleClose}
                >
                    <div className="preview-header">
                        <div>
                            <small>
                                {type === "seller"
                                    ? "HÓA ĐƠN BÁN HÀNG"
                                    : "PHIẾU THU"}
                            </small>
                            <h4>{transaction.code}</h4>
                        </div>

                        <button type="button" onClick={() => setOpened(false)}>
                            ×
                        </button>
                    </div>

                    {loading && (
                        <div className="preview-loading">
                            <span className="preview-spinner" />
                            Đang tải thông tin...
                        </div>
                    )}

                    {error && (
                        <div className="preview-error">{error}</div>
                    )}

                    {!loading && !error && details && (
                        <div className="preview-content">
                            <div className="preview-info">
                                <div>
                                    <label>Ngày giao dịch</label>
                                    <strong>{dateText(details.date)}</strong>
                                </div>
                                <div>
                                    <label>Khách hàng</label>
                                    <strong>{details.customer}</strong>
                                </div>

                                {type === "seller" && (
                                    <div>
                                        <label>Trạng thái</label>
                                        <strong className={
                                            details.debt > 0
                                                ? "preview-debt"
                                                : "preview-paid"
                                        }>
                                            {details.status}
                                        </strong>
                                    </div>
                                )}
                            </div>

                            {type === "seller" ? (
                                <>
                                    <h5>Chi tiết hàng hóa</h5>
                                    <div className="preview-items">
                                        {details.items.map((item, index) => (
                                            <div className="preview-item" key={index}>
                                                <div>
                                                    <strong>{item.name}</strong>
                                                    <small>
                                                        {item.quantity} {item.unit}
                                                    </small>
                                                </div>
                                                <b>{formatMoney(
                                                    item.price * item.quantity
                                                )}</b>
                                            </div>
                                        ))}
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
                                </>
                            ) : (
                                <div className="preview-receipt">
                                    <div>
                                        <label>Số tiền thu</label>
                                        <strong>{formatMoney(details.amount)}</strong>
                                    </div>
                                    <div>
                                        <label>Hình thức thanh toán</label>
                                        <b>{details.method}</b>
                                    </div>
                                    <div>
                                        <label>Ghi chú</label>
                                        <b>{details.note}</b>
                                    </div>
                                </div>
                            )}

                            <div className="preview-demo-note">
                                Dữ liệu minh họa
                            </div>
                        </div>
                    )}
                </div>,
                document.body
            )}
        </span>
    );
}

export default TransactionPreview;
