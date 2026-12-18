import "../reportreceipt.css";

import { useState, useEffect } from "react";

import useReportReceipt from "../hooks/usereportreceipt";

import ReportReceiptFilter from "../components/ReportReceiptFilter";
import ReportReceiptTable from  "../components/ReportReceiptTable";
import ReportReceiptDetailDialog from "../components/ReportReceiptDetailDialog";
//import SellersMobileList from "../components/SellersMobileList";

function ReportReceiptPage(){
    const {
        reportReceipts,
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
        reportReceiptDetail,
        detailLoading,
        detailPage,
        detailPageSize,
        detailTotal,
        setDetailPage,
        setDetailPageSize,
        setDetailTotal,
        fetchReportReceiptDetail,
        selectedReportDate,
        setSelectedReportDate,
    } = useReportReceipt();

    // detect Mobile
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    const [modelOpen, setModelOpen] = useState(false);
    const [selectedSeller, setSelectedSeller] = useState({});

    useEffect(() => {
        const handleSize = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        window.addEventListener("resize", handleSize);
        return () => window.removeEventListener("resize", handleSize);
    }, []);  

    const handleDetail = (item) => {
        setSelectedSeller(item);
        setModelOpen(true);
        setSelectedReportDate(item);
        setDetailPage(1);
    }   

    return (
        <div className="module-page">
            <div className="row">
                <div className="col-12 col-md-3">
                    <ReportReceiptFilter onSearch={setKeyword} isMobile={isMobile}/>
                </div>
                <div className="col-12 col-md-9">
                    <div className="module-table desktop-only">
                        <ReportReceiptTable
                            data={reportReceipts}
                            loading={loading}
                            page={page}
                            pageSize={pageSize}
                            total={total}
                            onPageChange={setPage}
                            onPageSizeChange={setPageSize}
                            onViewDetail={handleDetail}
                        />  
                    </div>
                    {/**
                    <div className="mobile-list">
                        <SellersMobileList
                            data={sellers}
                            loading={loading}
                            page={page}
                            pageSize={pageSize}
                            total={total}
                            onPageChange={setPage}
                            onPageSizeChange={setPageSize}
                            onDetail={handleDetail}
                            onDelete={handleDeleteClick}
                        />
                    </div>
                    */}
                </div>
            </div>
            <ReportReceiptDetailDialog
                open={modelOpen}
                onClose={() => setModelOpen(false)}
                header={selectedSeller}
                data={reportReceiptDetail}
                loading={detailLoading}
                page={detailPage}
                pageSize={detailPageSize}
                total={detailTotal}
                onPageChange={setDetailPage}
                onPageSizeChange={setDetailPageSize}
            />
        </div>
    );
}

export default ReportReceiptPage;