import { useEffect, useState, useCallback } from "react";
import { getSellersApi, createSellersApi, getSellerItmeApi, getPaymentApi, getSellerInfoApi, deleteSellersApi } from "../services/sellers.service";

export default function useSellers(){
    const [sellers, setSellers] = useState([]);
    const [loading, setLoading] = useState(false);

    //pagination
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [total, setTotal] = useState(0);

    //search
    const [keyword, setKeyword] = useState('');

    // Detail Seller
    const [sellerItems, setSellerItems] = useState([]);

    // Seller Payment
    const [sellerpayment, setSellerpayment] = useState([]);

    // Seller Info
    const [sellerInfo, setSellerInfo] = useState({});

    //reload trigger
    const [reloadKey, setReloadKey] = useState(0);

    //Fetch sellers
    const fetchSellers = async () => {
        try{
            setLoading(true);
            const res = await getSellersApi({
                page,
                limit: pageSize,
                search: {
                    code: keyword.code,
                    customer: keyword.customer,
                    product: keyword.product,
                    date_start: keyword.date_start,
                    date_end: keyword.date_end
                },
            });
            setSellers(res.data.rows || []);
            setTotal(res.data.pagination.total || 0);
        }catch(err){
            console.error("fetchSellers error: ", err);
        }finally{
            setLoading(false);
        }
    };

    //Fetch seller item
    const fetchSellerItems = useCallback(async (sellerId) => {
        try{
            const res = await getSellerItmeApi(sellerId);
            setSellerItems(res.data || []);
        }catch(err){
            console.log("fetchSellerItems error: ", err);
        }
    }, []);

    // Ftech Payment Seller
    const fetchSellerPayment = useCallback(async (sellerId) => {
        try{
            const res = await getPaymentApi(sellerId);
            setSellerpayment(res.data || []);
        }catch(error){
            console.log("fetchSellerpayment error: ", error);
        }
    }, []);

    // Fetch Seller Info
    const fetchSellerInfo = useCallback(async (sellerId) => {
        try{
            const res = await getSellerInfoApi(sellerId);
            setSellerInfo(res.data || {});
        }catch(error){
            console.log("fetchSellerInfo error: ", error);
        }
    }, []);

    const reload = () => {
        setReloadKey((k) => k + 1);
    };

    useEffect(() => {
        fetchSellers();
    }, [page, pageSize, keyword, reloadKey]);

    return {
        sellers,
        loading,
        page,
        pageSize,
        total,
        keyword,
        setPage,
        setPageSize,
        setKeyword,
        reload,
        sellerItems,
        sellerpayment,
        createSellersApi,
        fetchSellerItems,
        fetchSellerPayment,
        fetchSellerInfo,
        sellerInfo,
        deleteSellersApi
    };
}