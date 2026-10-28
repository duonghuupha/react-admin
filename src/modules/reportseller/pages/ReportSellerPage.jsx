import "../reportseller.css";

import { useState, useEffect } from "react";

import useReportSeller from "../hooks/usereportseller";

import ReportSellerFilter from "../components/ReportSellerFilter";
import ReportSellerTable from  "../components/ReportSellerTable";
//import SellersMobileList from "../components/SellersMobileList";

function ReportSellerPage(){
    const {reportsellers, loading, page, pageSize, total, setPage, setPageSize, setKeyword} = useReportSeller();

    // detect Mobile
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

    useEffect(() => {
        const handleSize = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        window.addEventListener("resize", handleSize);
        return () => window.removeEventListener("resize", handleSize);
    }, []);
    

    console.log(reportsellers);

    return (
        <div className="module-page">
            <div className="row">
                <div className="col-12 col-md-3">
                    <ReportSellerFilter onSearch={setKeyword} isMobile={isMobile}/>
                </div>
                <div className="col-12 col-md-9">
                    <div className="module-table desktop-only">
                        <ReportSellerTable
                            data={reportsellers}
                            loading={loading}
                            page={page}
                            pageSize={pageSize}
                            total={total}
                            onPageChange={setPage}
                            onPageSizeChange={setPageSize}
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
        </div>
    );
}

export default ReportSellerPage;