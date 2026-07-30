import "../sellers.css";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import useSellers from "../hooks/useSellers";
import { useToast } from "../../../context/ToastContext";

//import SellersHeader from "../components/SellersHeader";
import SellersFilter from "../components/SellersFilter";
import SellersTable from  "../components/SellersTable";
import SellersMobileList from "../components/SellersMobileList";

function SellersPage(){
    const {sellers, loading, page, pageSize, total, keyword, keyproduct, setPage, setPageSize, setKeyword, reload, createSellersApi, updateSellersApi, deleteSellersApi} = useSellers();
    const {toast} = useToast();
    const navigate = useNavigate();

    // detect Mobile
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    const [modelOpen, setModalOpen] = useState(false);
    const [showFilter, setShowFilter] = useState(false);

    useEffect(() => {
        const handleSize = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        window.addEventListener("resize", handleSize);
        return () => window.removeEventListener("resize", handleSize);
    }, []);

    const handleCreate = () => {
        navigate('/sellers/create');
    }

    const handleDetail = (item) => {
        console.log('Update');
    }
    
    return (
        <div className="module-page">
            <div className="row">
                <div className="col-12 col-md-3">
                    <SellersFilter onSearch={setKeyword} onCreate={handleCreate} isMobile={isMobile}/>
                </div>
                <div className="col-12 col-md-9">
                    <div className="module-table desktop-only">
                        <SellersTable
                            data={sellers}
                            loading={loading}
                            page={page}
                            pageSize={pageSize}
                            total={total}
                            keyword={keyword}
                            onDetail={handleDetail}
                            onPageChange={setPage}
                            onPageSizeChange={setPageSize}
                        />  
                    </div>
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
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SellersPage;