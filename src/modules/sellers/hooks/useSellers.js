import { useEffect, useState, useCallback } from "react";
import { getSellersApi, createSellersApi, getSellerItmeApi } from "../services/sellers.service";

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
        createSellersApi,
        fetchSellerItems
    };
}