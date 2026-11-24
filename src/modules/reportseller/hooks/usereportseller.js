import {useEffect, useState, useCallback} from "react";
import {getReportSellerApi, getReportSellerDetailApi} from "../services/reportseller.service";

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

    // Chi tiết hóa đơn theo ngày
    const [reportSellerDetail, setReportSellerDetail] = useState([]);
    const [detailLoading, setDetailLoading] = useState(false);
    const [detailPage, setDetailPage] = useState(1);
    const [detailPageSize, setDetailPageSize] = useState(20);
    const [detailTotal, setDetailTotal] = useState(0);
    const [selectedReportDate, setSelectedReportDate] = useState(null);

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

    const fetchReportSellerDetail = useCallback(async (date, currentPage = 1, currentPageSize = 20) => {
        if (!date) return;
        try {
            setDetailLoading(true);
            const res = await getReportSellerDetailApi({
                date,
                page: currentPage,
                limit: currentPageSize,
            });
            setReportSellerDetail(res.data?.rows || []);
            setDetailTotal(res.data?.pagination?.total || 0);
        } catch (error) {
            console.error("fetchReportSellerDetail error:", error);
            setReportSellerDetail([]);
            setDetailTotal(0);
        } finally {
            setDetailLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchReportSellers();
    }, [page, pageSize, keyword, reloadKey]);

    useEffect(() => {
        if (!selectedReportDate?.report_date) return;

        fetchReportSellerDetail(
            selectedReportDate.report_date,
            detailPage,
            detailPageSize
        );
    }, [
        selectedReportDate,
        detailPage,
        detailPageSize,
        fetchReportSellerDetail,
    ]);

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
        setReloadKey,
        reportSellerDetail,
        detailLoading,
        detailPage,
        detailPageSize,
        detailTotal,
        setDetailPage,
        setDetailPageSize,
        setDetailTotal,
        fetchReportSellerDetail,
        selectedReportDate,
        setSelectedReportDate,
    };
}