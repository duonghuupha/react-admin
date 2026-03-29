import "../sellers.css";

import { useNavigate } from "react-router-dom";
import useSellers from "../hooks/useSellers";
import { useToast } from "../../../context/ToastContext";

import SellersHeader from "../components/SellersHeader";
import SellersTable from  "../components/SellersTable";
import SellersMobileList from "../components/SellersMobileList";

function SellersPage(){
    const {sellers, loading, page, pageSize, total, keyword, keyproduct, setPage, setPageSize, setKeyword, reload, createSellersApi, updateSellersApi, deleteSellersApi} = useSellers();
    const {toast} = useToast();
    const navigate = useNavigate();

    const handleCreate = () => {
        navigate('/sellers/create');
    }

    const handleDetail = (item) => {
        console.log('Update');
    }
    
    return (
        <div className="module-page">
            <SellersHeader
                keyword={keyword}
                onSearch={setKeyword}
                onCreate={handleCreate}
            />
            <div className="module-table desktop-only">
                <SellersTable
                    data={sellers}
                    loading={loading}
                    page={page}
                    pageSize={pageSize}
                    total={total}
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
    );
}

export default SellersPage;