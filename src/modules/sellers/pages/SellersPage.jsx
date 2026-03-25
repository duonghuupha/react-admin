import "../sellers.css";

import { useNavigate } from "react-router-dom";
import useSellers from "../hooks/useSellers";
import { useToast } from "../../../context/ToastContext";

import SellersHeader from "../components/SellersHeader";
import SellersTable from  "../components/SellersTable";

function SellersPage(){
    const {sellers, loading, page, pageSize, total, keyword, keyproduct, setPage, setPageSize, setKeyword, reload, createSellersApi, updateSellersApi, deleteSellersApi} = useSellers();
    const {toast} = useToast();
    const navigate = useNavigate();

    const handleCreate = () => {
        navigate('selles/create');
    }

    const handleEdit = (item) => {
        console.log('Update');
    }

    const handleDeleteClick = (item) => {
        console.log("Delete");
    }

    const handleConfirmDelete = () => {
        console.log("'Confirm Delete");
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
                    onEdit={handleEdit}
                    onDelete={handleDeleteClick}
                    onPageChange={setPage}
                    onPageSizeChange={setPageSize}
                />  
            </div>
        </div>
    );
}

export default SellersPage;