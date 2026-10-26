import {useEffect, useState} from "react";
import {getReportSellerApi} from "../services/reportseller.service";

export default function useReportSeller(){
    const [reportSellers, setReportSellers] = useState([]);
    const [loading, setLoading] = useState(false);

    //pagination
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [total, setTotal] = useState(0);

    //search
    const [keyword, setKeyword] = useState('');

    //reload trigger
    const [reloadKey, setReloadKey] = useState(0);

    //Fetch report sellers
    const fetchReportSellers = async () => {
        try{
            setLoading(true);
            const res = await getReportSellerApi({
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
            setReportSellers(res.data.rows || []);
            setTotal(res.data.pagination.total || 0);
        }catch(err){
            console.error("fetchReportSellers error: ", err);
        }finally{
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReportSellers();
    }, [page, pageSize, keyword, reloadKey]);

    return {
        reportSellers,
        loading,
        page,
        setPage,
        pageSize,
        setPageSize,
        total,
        keyword,
        setKeyword,
        reloadKey,
        setReloadKey
    };
}