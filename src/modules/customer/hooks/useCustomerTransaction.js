import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { getSellerItemApi, getReceiptDetailApi } from "../services/customerTransaction.service";

export default function useCustomerTransaction() {
    const [customerSeller, setCustomerSeller] = useState(null);
    const [receiptDetail, setReceiptDetail] = useState(null);
    const fetchCustomerSeller = useCallback(async (sellerId) => {
        if (!sellerId) {
            throw new Error("Không tìm thấy ID hóa đơn");
        }
        const res = await getSellerItemApi(sellerId);
        const data = res.data || null;
        setCustomerSeller(data);
        return data;
    }, []);

    const fetchReceiptDetail = useCallback(async (receiptId) => {
        if (!receiptId) {
            throw new Error("Không tìm thấy ID phiếu thu");
        }
        const res = await getReceiptDetailApi(receiptId);
        const data = res.data || null;
        setReceiptDetail(data);
        return data;
    }, []);
    return {
        customerSeller,
        receiptDetail,
        fetchCustomerSeller,
        fetchReceiptDetail
    };
}
