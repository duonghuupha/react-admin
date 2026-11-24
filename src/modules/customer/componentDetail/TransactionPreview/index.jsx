import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import PreviewHeader from "./views/PreviewHeader";
import SellerPreview from "./views/SellerPreview";
import ReceiptPreview from "./views/ReceiptPreview";
import { getPreviewPosition } from "./utils/previewUtils";
import "../../TransactionPreview.css";

import useCustomerTransaction from "../../hooks/useCustomerTransaction";

const previewCache = new Map();

function TransactionPreview({ transaction, loadDetails }) {
    const { fetchCustomerSeller, receiptDetail, fetchReceiptDetail } = useCustomerTransaction();
    const [opened, setOpened] = useState(false);
    const [loading, setLoading] = useState(false);
    const [details, setDetails] = useState(null);
    const [error, setError] = useState("");
    const [position, setPosition] = useState({ top: 0, left: 0 });

    const timer = useRef(null);
    const triggerRef = useRef(null);

    const type = transaction?.transaction_type;
    const cacheKey = `${type}:${transaction?.id || transaction?.seller_id || transaction?.receipt_id || transaction?.code}`;

    const handleOpen = async () => {
        clearTimeout(timer.current);

        if (!triggerRef.current) return;

        setPosition(
            getPreviewPosition(triggerRef.current.getBoundingClientRect())
        );

        setOpened(true);

        if (previewCache.has(cacheKey)) {
            setDetails(previewCache.get(cacheKey));
            setError("");
            return;
        }

        setLoading(true);
        setError("");
        setDetails(null);

        try {
            let result;

            if (type === "seller") {
                const sellerId = transaction?.seller_id ?? transaction?.id;

                const apiItems = await fetchCustomerSeller(sellerId);

                result = {
                    ...transaction,
                    items: apiItems.map((item) => ({
                        id: item.product_id,
                        name: item.product_name,
                        quantity: Number(item.qty),
                        unit: item.unit_name,
                        price: Number(item.final_price ?? item.price)
                    })),
                    total: Number(transaction?.incurred_amount || 0),
                    paid: Number(transaction?.paid_amount || 0),
                    debt: Math.max(
                        0,
                        Number(transaction?.incurred_amount || 0) -
                        Number(transaction?.paid_amount || 0)
                    ),
                    date: transaction?.created_at,
                    status: Number(transaction?.incurred_amount || 0) >
                        Number(transaction?.paid_amount || 0)
                        ? "Còn công nợ"
                        : "Đã thanh toán"
                };
            } else {
                const receiptId = transaction?.receipt_id ?? transaction?.id;

                if (!receiptId) {
                    throw new Error("Không tìm thấy ID phiếu thu");
                }

                // Gọi API chi tiết phiếu thu thông qua Hook
                const apiReceipt = await fetchReceiptDetail(receiptId);

                if (!apiReceipt) {
                    throw new Error("Không lấy được thông tin phiếu thu");
                }

                // Chuẩn hóa dữ liệu API theo cấu trúc ReceiptPreview đang sử dụng
                const receipt = Array.isArray(apiReceipt)
                    ? apiReceipt[0] || {}
                    : apiReceipt;

                const cashAmount = Number(receipt.cash_amount || 0);
                const bankAmount = Number(receipt.bank_amount || 0);

                let method = receipt.payment_method || receipt.method || "";

                if (!method) {
                    if (cashAmount > 0 && bankAmount > 0) {
                        method = "Tiền mặt + Chuyển khoản";
                    } else if (cashAmount > 0) {
                        method = "Tiền mặt";
                    } else if (bankAmount > 0) {
                        method = "Chuyển khoản";
                    }
                }

                result = {
                    ...receipt,
                    code: receipt.code || transaction.code,
                    date: receipt.date_receipt || receipt.created_at || transaction.created_at,
                    customer: receipt.customer_name || transaction.customer_name || "—",
                    amount: Number(receipt.total_amount || transaction.paid_amount || 0),
                    method: method || "—",
                    note: receipt.note || ""
                };
            }

            previewCache.set(cacheKey, result);
            setDetails(result);

        } catch (err) {
            console.error("Lỗi tải chi tiết giao dịch:", err);
            setError(err?.message || "Không tải được dữ liệu giao dịch.");
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        timer.current = setTimeout(() => setOpened(false), 180);
    };

    const closeImmediately = () => {
        clearTimeout(timer.current);
        setOpened(false);
    };

    return (
        <span className="transaction-preview-wrapper" ref={triggerRef} onMouseEnter={handleOpen} onMouseLeave={handleClose}>
            <span className="transaction-preview-code">
                {transaction?.code || "—"}
            </span>
            {opened && createPortal(
                <div className="transaction-preview-popup" style={{ top: position.top, left: position.left,}} onMouseEnter={() => clearTimeout(timer.current)} onMouseLeave={handleClose}>
                    <PreviewHeader
                        type={type}
                        code={transaction?.code}
                        onClose={closeImmediately}
                    />
                    {loading && (
                        <div className="preview-loading">
                            <span className="preview-spinner" />
                            Đang tải thông tin...
                        </div>
                    )}
                    {error && <div className="preview-error">{error}</div>}
                    {!loading && !error && details && (
                        type === "seller"
                            ? <SellerPreview details={details} />
                            : <ReceiptPreview details={details} />
                    )}
                </div>,
                document.body
            )}
        </span>
    );
}

export default TransactionPreview;
