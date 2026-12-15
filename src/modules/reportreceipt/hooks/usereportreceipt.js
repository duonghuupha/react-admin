import { useEffect, useState, useCallback } from "react";
import {
    getReportReceiptApi,
    getReportSellerDetailApi
} from "../services/reportreceipt.service";

export default function useReportReceipt() {
    const [reportReceipts, setReportReceipts] = useState([]);
    const [loading, setLoading] = useState(false);

    // Pagination
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [total, setTotal] = useState(0);

    // Search
    const [keyword, setKeyword] = useState('');

    // Reload trigger
    const [reloadKey, setReloadKey] = useState(0);

    // Chi tiết báo cáo thu theo ngày
    const [reportReceiptDetail, setReportReceiptDetail] = useState([]);
    const [detailLoading, setDetailLoading] = useState(false);
    const [detailPage, setDetailPage] = useState(1);
    const [detailPageSize, setDetailPageSize] = useState(20);
    const [detailTotal, setDetailTotal] = useState(0);
    const [selectedReportDate, setSelectedReportDate] = useState(null);

    // Fetch danh sách báo cáo thu
    const fetchReportReceipts = async () => {
        try {
            setLoading(true);

            const res = await getReportReceiptApi({
                page,
                limit: pageSize,
                search: {
                    code: keyword.code,
                    customer: keyword.customer,
                    date_start: keyword.date_start,
                    date_end: keyword.date_end
                },
            });

            setReportReceipts(res.data.rows || []);
            setTotal(res.data.pagination.total || 0);

        } catch (err) {
            console.error("fetchReportReceipts error: ", err);
        } finally {
            setLoading(false);
        }
    };

    // Fetch chi tiết báo cáo thu theo ngày
    const fetchReportReceiptDetail = useCallback(
        async (date, currentPage = 1, currentPageSize = 20) => {
            if (!date) return;

            try {
                setDetailLoading(true);

                const res = await getReportSellerDetailApi({
                    date,
                    page: currentPage,
                    limit: currentPageSize,
                });

                setReportReceiptDetail(res.data?.rows || []);
                setDetailTotal(res.data?.pagination?.total || 0);

            } catch (error) {
                console.error("fetchReportReceiptDetail error:", error);

                setReportReceiptDetail([]);
                setDetailTotal(0);

            } finally {
                setDetailLoading(false);
            }
        },
        []
    );

    // Theo dõi thay đổi bộ lọc và phân trang
    useEffect(() => {
        fetchReportReceipts();
    }, [page, pageSize, keyword, reloadKey]);

    // Theo dõi ngày được chọn và phân trang chi tiết
    useEffect(() => {
        if (!selectedReportDate?.report_date) return;

        fetchReportReceiptDetail(
            selectedReportDate.report_date,
            detailPage,
            detailPageSize
        );

    }, [
        selectedReportDate,
        detailPage,
        detailPageSize,
        fetchReportReceiptDetail,
    ]);

    return {
        reportReceipts,
        loading,

        // Pagination
        page,
        setPage,
        pageSize,
        setPageSize,
        total,

        // Search
        keyword,
        setKeyword,

        // Reload
        reloadKey,
        setReloadKey,

        // Chi tiết báo cáo
        reportReceiptDetail,
        detailLoading,
        detailPage,
        detailPageSize,
        detailTotal,
        setDetailPage,
        setDetailPageSize,
        setDetailTotal,
        fetchReportReceiptDetail,

        // Ngày được chọn
        selectedReportDate,
        setSelectedReportDate,
    };
}