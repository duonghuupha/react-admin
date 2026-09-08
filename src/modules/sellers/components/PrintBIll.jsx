import "../print_bill.css";

import {useParams} from "react-router-dom";
import useSeller from "../hooks/useSellers";
import { useEffect } from "react";

const PrintBill = () => {
    const { id } = useParams();

    const {fetchSellerInfo, sellerInfo, fetchSellerItems, sellerItems, fetchSellerPayment, sellerpayment} = useSeller();

    useEffect(() => {
        if (!id) return;
        fetchSellerInfo(id);
        fetchSellerItems(id);
        fetchSellerPayment(id);
    }, [id, fetchSellerInfo, fetchSellerItems, fetchSellerPayment]);

    const invoiceData = sellerInfo?.[0] || {};
    const paymentData = sellerpayment?.[0] || {};
    const items = sellerItems || [];

    useEffect(() => {
        if (!invoiceData.id) {
            console.log("PRINT BILL - CHƯA CÓ HÓA ĐƠN");
            return;
        }
        if (!items.length) {
            console.log("PRINT BILL - CHƯA CÓ SẢN PHẨM");
            return;
        }
        if (!Array.isArray(sellerpayment)) {
            console.log("PRINT BILL - ĐANG CHỜ PAYMENT");
            return;
        }
        const timer = setTimeout(() => {
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    const bill = document.querySelector(".print-bill");
                    console.log("PRINT BILL - DOM:", bill);
                    if (!bill) {
                        console.log("PRINT BILL - KHÔNG TÌM THẤY DOM");
                        return;
                    }
                    console.log("PRINT BILL - DOM ĐÃ RENDER, GỌI WINDOW.PRINT()");
                    window.print();
                });
            });
        }, 500);
        return () => {clearTimeout(timer);};

    }, [invoiceData.id, items.length, sellerpayment]);

    const formatMoney = (value) => {
        return Number(value || 0).toLocaleString("vi-VN");
    };

    const getPaymentMethod = (method) => {
        switch (method) {
            case "cash":
                return "Tiền mặt";
            case "bank":
                return "Chuyển khoản";
            case "transfer":
                return "Chuyển khoản";
            case "card":
                return "Thẻ";
            default:
                return method || "";
        }
    };

    return (
        <div className="print-bill-page">
            <div className="print-bill">
                <div className="bill-header">
                    <div className="bill-store-name">
                        TRUNG TÂM THÚ CƯNG IVYVET
                    </div>
                    <div className="bill-store-info">
                        Số 41 - Đào Xuyên - Bát Tràng - Hà Nội
                    </div>
                    <div className="bill-store-info">
                        SĐT: 0899 315 115
                    </div>
                </div>
                <div className="bill-title">
                    HÓA ĐƠN BÁN HÀNG
                </div>
                <div className="bill-info">
                    <div>
                        <span>Mã HĐ:</span>{" "}
                        {invoiceData.code || ""}
                    </div>
                    <div>
                        <span>Ngày:</span>{" "}
                        {invoiceData.created_at || ""}
                    </div>
                </div>
                <div className="bill-customer">
                    {invoiceData.customer_name && (
                        <div>
                            <span>Khách hàng:</span>{" "}
                            {invoiceData.customer_name}
                        </div>
                    )}
                    {invoiceData.customer_phone && (
                        <div>
                            <span>SĐT:</span>{" "}
                            {invoiceData.customer_phone}
                        </div>
                    )}
                    {invoiceData.customer_address && (
                        <div>
                            <span>Địa chỉ:</span>{" "}
                            {invoiceData.customer_address}
                        </div>
                    )}
                </div>
                <div className="bill-line" />
                <div className="bill-items">
                    <div className="bill-item-header">
                        <div className="item-name">Sản phẩm</div>
                        <div className="item-qty">SL</div>
                        <div className="item-total">T.Tiền</div>
                    </div>
                    {items.map((item, index) => (
                        <div className="bill-item" key={item.product_id || index}>
                            <div className="bill-item-main">
                                <div className="bill-item-name">{item.product_name}</div>
                                <div className="bill-item-code">
                                    {item.product_code}
                                    {item.unit_name && (<> - {item.unit_name}</>)}
                                </div>
                                <div className="bill-item-price">
                                    Đơn giá: {formatMoney(item.price)}đ
                                </div>
                            </div>
                            <div className="bill-item-qty">{item.qty}</div>
                            <div className="bill-item-total">{formatMoney(item.total)}đ</div>
                            {Number(item.discount || 0) > 0 && (
                                <div className="bill-item-discount">
                                    Giảm giá: {formatMoney(item.discount)}đ
                                </div>
                            )}
                        </div>
                    ))}
                </div>
                <div className="bill-line" />
                <div className="bill-summary">
                    <div className="summary-row">
                        <span>Tạm tính:</span>
                        <strong>
                            {formatMoney(invoiceData.total_amount)}đ
                        </strong>
                    </div>
                    <div className="summary-row">
                        <span>Giảm giá:</span>
                        <strong>
                            {formatMoney(invoiceData.discount_amount)}đ
                        </strong>
                    </div>
                    <div className="summary-row summary-total">
                        <span>TỔNG TIỀN:</span>
                        <strong>
                            {formatMoney(invoiceData.final_amount)}đ
                        </strong>
                    </div>
                    <div className="summary-row">
                        <span>Đã thanh toán:</span>
                        <strong>
                            {formatMoney(invoiceData.paid_amount)}đ
                        </strong>
                    </div>
                    <div className="summary-row">
                        <span>Phương thức:</span>
                        <strong>
                            {getPaymentMethod(paymentData.method)}
                        </strong>
                    </div>
                    <div className="summary-row">
                        <span>Còn nợ:</span>
                        <strong>
                            {formatMoney(invoiceData.debt_amount)}đ
                        </strong>
                    </div>
                </div>
                <div className="bill-line" />
                <div className="bill-footer">
                    <div className="bill-thanks">Cảm ơn quý khách!</div>
                    <div>Hẹn gặp lại!</div>
                </div>
            </div>
        </div>
    );
};

export default PrintBill;