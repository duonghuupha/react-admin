import "../receipts.css";

import { useState, useEffect } from "react";

import useReceipts from "../hooks/useReceipts";
import { useToast } from "../../../context/ToastContext";

import ReceiptsFilter from "../components/ReceiptsFilter";
import ReceiptsTable from "../components/ReceiptsTable";
import ReceiptsMobileList from "../components/ReceiptsMobileList";
import ReceiptsModal from "../components/ReceiptsModal";
import ReceiptsConfirmDelete from "../components/ReceiptsConfirmDelete";
import ReceiptsDetailModal from "../components/ReceiptsDetailModal";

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
        customerDebt,
        reloadKey,
        setReloadKey,
        createReceiptsApi,
        fetchReceipts,
        updateReceiptsApi,
        deleteReceiptsApi,
        fetchComboCustomer,
        fetchCustomerDebt} = useReceipts();
    const {toast} = useToast();
    const [editting, setEditting] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectItem, setSelectItem] = useState(null);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [modalOpenDetail, setModalOpenDetail] = useState(false);

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    useEffect(() => {
        const handleSize = () => {
            setIsMobile(window.innerWidth <= 768);
        };<i className="bi bi-search"></i>
        window.addEventListener("resize", handleSize);
        return () => window.removeEventListener("resize", handleSize);
    }, []);
    
    const validateForm = (formData) => {
        if(!formData.code) return "Chưa có mã phiếu thu";
        if(!formData.date_receipt) return "Chưa có ngày phiếu thu";
        if(formData.types === "debt" && !formData.customer_id) return "Chưa chọn khách hàng";
        const total = Number(formData.cash_amount || 0) + Number(formData.bank_amount || 0);
        if(total <= 0) return "Tổng tiền thu phải lớn hơn 0";
        if(formData.types === "debt" && total > Number(customerDebt?.current_debt || 0)) return "Tổng tiền thu không được lớn hơn số nợ hiện tại của khách hàng";
        return null;
    }

    const handleCreate = () => {
        setEditting(null);
        setModalOpen(true);
    }

    const handleEdit = (item) => {
        setEditting(item);
        setModalOpen(true);
    }

    const handleSubmit = async(formData) => {
        const error = validateForm(formData);
        if(editting){
            if(error){
                toast.error(error);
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
            if(error){
                toast.error(error);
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

    const handleDetail = (item) => {
        setSelectItem(item);
        setModalOpenDetail(true);
    }

    const handleDelete = async(item) => {
        setSelectItem(item);
        setConfirmOpen(true);
    }

    const handleConfirmDelete = async ({id, reason}) => {
        try{
            const res = await deleteReceiptsApi(id, reason);
            if(res.status === "success"){
                toast.success("Xóa phiếu thu thành công");
                setConfirmOpen(false);
                setSelectItem(null);
                setReloadKey(prev => prev + 1);
            }else{
                toast.error(res.message || "Có lỗi xảy ra khi xóa phiếu thu");
            }
        }catch(err){
            toast.error(error.message || "Có lỗi xảy ra khi xóa phiếu thu");
        }   
       //console.log("Delete receipt", id, reason);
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
                            onDetail={handleDetail}
                            onDelete={handleDelete}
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
                            onDelete={handleDelete}
                        />
                    </div>
                </div>
            </div>
            <ReceiptsModal
                open={modalOpen}
                editing={editting}
                comboCustomer={comboCustomer}
                customerDebt={customerDebt}
                fetchCustomerDebt={fetchCustomerDebt}
                onSearch={setCustomerKeyword}
                onClose={() => setModalOpen(false)}
                onSubmit={handleSubmit}
            />
            <ReceiptsConfirmDelete
                open={confirmOpen}  
                item={selectItem}
                onConfirm={handleConfirmDelete}
                onCancel={() => setConfirmOpen(false)}
            />
            <ReceiptsDetailModal
                open={modalOpenDetail}
                item={selectItem}
                OnClose={() => setModalOpenDetail(false)}
            />
        </div>
    );
}
export default ReceiptsPage;