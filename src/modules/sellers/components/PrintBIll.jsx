import "../print_bill.css";

import {useParams} from "react-router-dom";
import useSeller from "../hooks/useSellers";
import { useEffect } from "react";

const PrintBill = () => {
    const {id} = useParams();
    const {fetchSellerInfo, sellerInfo, fetchSellerItems, sellerItems, fetchSellerPayment, sellerpayment} = useSeller();

    useEffect (() => {
        if(!id) return;
        console.log("ID hóa đơn: ", id);
        fetchSellerInfo(id); fetchSellerItems(id); fetchSellerPayment(id);
    }, [id, fetchSellerInfo, fetchSellerItems, fetchSellerPayment]);

    console.log("Thông tin hóa đơn: ", sellerInfo);
    console.log("Danh sách sản phẩm: ", sellerItems);
    console.log("Thanh toán: ", sellerpayment);

    // DATA DEMO
    const invoice = {
        code: "HD-20260817-BZW0",
        date: "17/08/2026 21:19",
        customer: "Trần Thu Hương",
        phone: "035 444 2585",

        items: [
            {
                id: 1,
                code: "624156",
                name: "Pate Snappy Tom 400g",
                unit: "Lon",
                quantity: 1,
                price: 35000,
                discount: 0,
                total: 35000,
            },
            {
                id: 2,
                code: "276249",
                name: "7 Dental Effects 160g",
                unit: "Gói",
                quantity: 1,
                price: 70000,
                discount: 0,
                total: 70000,
            },
        ],

        total: 105000,
        discount: 0,
        finalTotal: 105000,
        paid: 105000,
        cash: 105000,
        change: 0,
    };

    const formatMoney = (value) => {
        return Number(value || 0).toLocaleString("vi-VN");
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

                {/* THÔNG TIN HÓA ĐƠN */}
                <div className="bill-info">
                    <div>
                        <span>Mã HĐ:</span> {sellerInfo?.[0]?.code}
                    </div>

                    <div>
                        <span>Ngày:</span> {sellerInfo?.[0]?.created_at}
                    </div>
                </div>

                {/* KHÁCH HÀNG */}
                <div className="bill-customer">
                    <div>
                        <span>Khách hàng:</span> {sellerInfo?.[0]?.customer_name}
                    </div>

                    {sellerInfo?.[0]?.customer_phone && (
                        <div>
                            <span>SĐT:</span> {sellerInfo?.[0]?.customer_phone}
                        </div>
                    )}
                </div>

                <div className="bill-line" />

                {/* DANH SÁCH SẢN PHẨM */}
                <div className="bill-items">
                    <div className="bill-item-header">
                        <div className="item-name">
                            Sản phẩm
                        </div>
                        <div className="item-qty">
                            SL
                        </div>
                        <div className="item-total">
                            T.Tiền
                        </div>
                    </div>
                    {sellerItems?.map((item) => (
                        <div className="bill-item" key={item.product_id}>
                            <div className="bill-item-name">
                                {item.product_name}
                                <div className="bill-item-code">
                                    {item.product_code} - {item.unit_name}
                                </div>
                                <div className="bill-item-price">
                                    {formatMoney(item.price)}đ
                                </div>
                            </div>
                            <div className="bill-item-qty">
                                {item.qty}
                            </div>
                            <div className="bill-item-total">
                                {formatMoney(item.total)}đ
                            </div>
                        </div>
                    ))}
                </div>
                <div className="bill-line" />
                <div className="bill-summary">
                    <div className="summary-row">
                        <span>Tạm tính:</span>
                        <strong>
                            {formatMoney(invoice.total)}đ
                        </strong>
                    </div>
                    <div className="summary-row">
                        <span>Giảm giá:</span>
                        <strong>
                            {formatMoney(invoice.discount)}đ
                        </strong>
                    </div>
                    <div className="summary-row summary-total">
                        <span>TỔNG TIỀN:</span>
                        <strong>
                            {formatMoney(invoice.finalTotal)}đ
                        </strong>
                    </div>
                    <div className="summary-row">
                        <span>Đã thanh toán:</span>
                        <strong>
                            {formatMoney(invoice.paid)}đ
                        </strong>
                    </div>
                    <div className="summary-row">
                        <span>Tiền mặt:</span>
                        <strong>
                            {formatMoney(invoice.cash)}đ
                        </strong>
                    </div>
                    <div className="summary-row">
                        <span>Khách trả lại:</span>
                        <strong>
                            {formatMoney(invoice.change)}đ
                        </strong>
                    </div>

                </div>

                <div className="bill-line" />

                {/* FOOTER */}
                <div className="bill-footer">
                    <div className="bill-thanks">
                        Cảm ơn quý khách!
                    </div>

                    <div>
                        Hẹn gặp lại!
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PrintBill;