import "../reportreceipt.css";

import { useState, useEffect } from "react";

import useReportSeller from "../hooks/usereportreceipt";

import ReportSellerFilter from "../components/ReportSellerFilter";
import ReportSellerTable from  "../components/ReportSellerTable";
import ReportSellerDetailDialog from "../components/ReportSellerDetailDialog";
//import SellersMobileList from "../components/SellersMobileList";

function ReportSellerPage(){
    const {
        reportSellers, 
        loading, 
        page, 
        pageSize, 
        total, 
        setPage, 
        setPageSize, 
        setKeyword, 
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
        setSelectedReportDate} = useReportSeller();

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
                    <ReportSellerFilter onSearch={setKeyword} isMobile={isMobile}/>
                </div>
                <div className="col-12 col-md-9">
                    <div className="module-table desktop-only">
                        <ReportSellerTable
                            data={reportSellers}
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
            <ReportSellerDetailDialog
                open={modelOpen}
                onClose={() => setModelOpen(false)}
                header={selectedSeller}
                data={reportSellerDetail}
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

export default ReportSellerPage;