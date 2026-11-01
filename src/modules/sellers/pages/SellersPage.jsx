import "../sellers.css";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import useSellers from "../hooks/useSellers";
import { useToast } from "../../../context/ToastContext";

//import SellersHeader from "../components/SellersHeader";
import SellersFilter from "../components/SellersFilter";
import SellersTable from  "../components/SellersTable";
import SellersMobileList from "../components/SellersMobileList";
import SellersDetailDialog from "../components/SellersDetailDialog";
import SellersConfirmDelete from "../components/SellersConfirmDelete";

function SellersPage(){
    const {sellers, loading, page, pageSize, total, keyword, keyproduct, setPage, setPageSize, setKeyword, reload, sellerItems, sellerpayment, createSellersApi, fetchSellerItems, fetchSellerPayment, fetchSellerInfo, sellerInfo, deleteSellersApi} = useSellers();
    const {toast} = useToast();
    const navigate = useNavigate();

    // detect Mobile
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    const [modelOpen, setModalOpen] = useState(false);
    const [showFilter, setShowFilter] = useState(false);
    const [selectedSeller, setSelectedSeller] = useState({});
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [selectItem, setSelectItem] = useState(null);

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

    const handleDeleteClick = (item) => {
        setSelectItem(item);
        setConfirmOpen(true);
    }

    const handleConfirmDelete = async () => {
        try{
            const res = await deleteSellersApi(selectItem.id);
            if(res.status === "success"){
                toast.success("Xóa thông tin hóa đơn thành công");
                setConfirmOpen(false);
                setSelectItem(null);
                reload();
            }else{
                toast.error(res.message || "Có lỗi xảy ra khi xóa hóa đơn");
            }
        }catch(err){
            toast.error(error.message || "Có lỗi xảy ra khi xóa hóa đơn");
        }   
    }

    const handleDetail = (item) => {
        setSelectedSeller(item);
        setModalOpen(true);
        fetchSellerItems(item.id);
        fetchSellerPayment(item.id);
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
                            onDelete={handleDeleteClick}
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
                            onDelete={handleDeleteClick}
                        />
                    </div>
                </div>
            </div>
            <SellersDetailDialog
                open={modelOpen}
                onClose={() => setModalOpen(false)}
                header={selectedSeller}
                items={sellerItems}
                payment={sellerpayment}
            />

            <SellersConfirmDelete
                open={confirmOpen}
                item={selectItem}
                onConfirm={handleConfirmDelete}
                onCancel={() => setConfirmOpen(false)}
            />
        </div>
    );
}

export default SellersPage;