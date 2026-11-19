import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { getSellerItemApi } from "../services/customerTransaction.service";

export default function useCustomerTransaction() {
    const [customerSeller, setCustomerSeller] = useState(null);
    const fetchCustomerSeller = useCallback(async (sellerId) => {
        if (!sellerId) {
            throw new Error("Không tìm thấy ID hóa đơn");
        }
        const res = await getSellerItemApi(sellerId);
        const data = res.data || null;
        setCustomerSeller(data);
        return data;
    }, []);
    return {
        customerSeller,
        fetchCustomerSeller
    };
}
