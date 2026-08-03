import "../receipts.css";

import { useState, useEffect } from "react";

import useReceipts from "../hooks/useReceipts";
import { useToast } from "../../../context/ToastContext";

import ReceiptsFilter from "../components/ReceiptsFilter";
import ReceiptsTable from "../components/ReceiptsTable";
import ReceiptsMobileList from "../components/ReceiptsMobileList";
import ReceiptsModal from "../components/ReceiptsModal";

function ReceiptsPage(){
    const {
        receipts,
        loading,
        page,
        setPage,
        pageSize,
        setPageSize,
        total,
        keyword,
        setKeyword,
        comboCustomer,
        customerKeyword,
        setCustomerKeyword,
        reloadKey,
        setReloadKey,
        createReceiptsApi,
        fetchReceipts,
        updateReceiptsApi,
        fetchComboCustomer} = useReceipts();
    const {toast} = useToast();
    const [editting, setEditting] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectItem, setSelectItem] = useState(null);

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    useEffect(() => {
        const handleSize = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        window.addEventListener("resize", handleSize);
        return () => window.removeEventListener("resize", handleSize);
    }, []);
    
    const requiredFields = ["code", "customer_id", "cash_amount", "bank_amount", "date_receipt"];
    const validateRequired = (data, requiredFields) => {
        return requiredFields.every(key => {
            const value = data[key];
            return value !== '' && value !== null && value !== undefined;
        });
    };

    const handleCreate = () => {
        setEditting(null);
        setModalOpen(true);
    }

    const handleEdit = (item) => {
        setEditting(item);
        setModalOpen(true);
    }

    const handleSubmit = async(formData) => {
        if(editting){
            if(!validateRequired(formData, requiredFields)){
                toast.error("Vui lòng điền đầy đủ thông tin");
                return;
            }
            try{
                await updateReceiptsApi(editting.id, formData);
                toast.success("Cập nhật phiếu thu thành công");
                setModalOpen(false);
                fetchReceipts();
            } catch (error) {
                toast.error("Có lỗi xảy ra khi cập nhật phiếu thu");
            }
        }else{
            if(!validateRequired(formData, requiredFields)){
                toast.error("Vui lòng điền đầy đủ thông tin");
                return;
            }
            try{
                await createReceiptsApi(formData);
                toast.success("Tạo phiếu thu thành công");
                setModalOpen(false);
                fetchReceipts();
            } catch (error) {
                toast.error("Có lỗi xảy ra khi tạo phiếu thu");
            }
        }
    }
    
    return (
        <div className="module-page">
            <div className="row">
                <div className="col-12 col-md-3">
                    <ReceiptsFilter 
                        onSearch={setKeyword} 
                        onCreate={handleCreate} 
                        isMobile={isMobile}
                    />
                </div>
                <div className="col-12 col-md-9">
                    <div className="module-table desktop-only">
                        <ReceiptsTable
                            data={receipts}
                            loading={loading}
                            page={page}
                            pageSize={pageSize}
                            total={total}
                            keyword={keyword}
                            onEdit={handleEdit}
                            onPageChange={setPage}
                            onPageSizeChange={setPageSize}
                        />
                    </div>
                    <div className="mobile-list">
                        <ReceiptsMobileList
                            data={receipts}
                            loading={loading}
                            page={page}
                            pageSize={pageSize}
                            total={total}
                            onPageChange={setPage}
                            onPageSizeChange={setPageSize}
                            onEdit={handleEdit}
                        />
                    </div>
                </div>
            </div>
            <ReceiptsModal
                open={modalOpen}
                editing={editting}
                comboCustomer={comboCustomer}
                onClose={() => setModalOpen(false)}
                onSubmit={handleSubmit}
            />
        </div>
    );
}
export default ReceiptsPage;