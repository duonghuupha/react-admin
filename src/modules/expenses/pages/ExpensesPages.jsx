import "../expenses.css";

import { useState, useEffect } from "react";

import useExpenses from "../hooks/useExpenses";
import { useToast } from "../../../context/ToastContext";

import ExpensesFilter from "../components/ExpensesFilter";
import ExpensesTable from "../components/ExpensesTable";
import ExpensesMobileList from "../components/ExpensesMobileList";
import ExpensesModal from "../components/ExpensesModal";
import ExpensesConfirmDelete from "../components/ExpensesConfirmDelete";

function ExpensesPages(){
    const {
        expenses,
        loading,
        page,
        setPage,
        pageSize,
        setPageSize,
        total,
        keyword,
        setKeyword,
        comboSupplier,
        supplierDebt,
        fetchSupplierDebt,
        reloadKey,
        setReloadKey,
        fetchExpenses,
        createExpensesApi,
        updateExpensesApi,
        deleteExpensesApi} = useExpenses();
    const {toast} = useToast();
    const [editting, setEditting] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectItem, setSelectItem] = useState(null);
    const [confirmOpen, setConfirmOpen] = useState(false);

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    useEffect(() => {
        const handleSize = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        window.addEventListener("resize", handleSize);
        return () => window.removeEventListener("resize", handleSize);
    }, []);
    
    const validateForm = (formData) => {
        if(!formData.code) return "Chưa có mã phiếu chi";
        if(!formData.date_expense) return "Chưa có ngày phiếu chi";
        if(!formData.supplier_id) return "Chưa chọn nhà cung cấp";
        const total = Number(formData.cash_amount || 0) + Number(formData.bank_amount || 0);
        if(total <= 0) return "Tổng tiền chi phải lớn hơn 0";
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

    const handleDelete = (item) => {
        setSelectItem(item);
        setConfirmOpen(true);
    }

    const handleConfirmDelete = async ({id, reason}) => {
        const res = await deleteExpensesApi(id, reason);
        if(res.status === "success"){
            toast.success("Hủy phiếu chi thành công");
            setConfirmOpen(false);
            setSelectItem(null);
            fetchExpenses();
        }else{
            toast.error("Hủy phiếu chi không thành công");
            setConfirmOpen(false);
            setSelectItem(null);
        }
    }

    const handleSubmit = async(formData) => {
        const error = validateForm(formData);
        if(editting){
            if(error){
                toast.error(error);
                return;
            }
            try{
                await updateExpensesApi(editting.id, formData);
                toast.success("Cập nhật phiếu chi thành công");
                setModalOpen(false);
                fetchExpenses();
            } catch (error) {
                toast.error("Có lỗi xảy ra khi cập nhật phiếu chi");
            }
        }else{
            if(error){
                toast.error(error);
                return;
            }
            try{
                await createExpensesApi(formData);
                toast.success("Tạo phiếu chi thành công");
                setModalOpen(false);
                fetchExpenses();
            } catch (error) {
                toast.error("Có lỗi xảy ra khi tạo phiếu chi");
            }
        }
    }

    return (
        <div className="module-page">
            <div className="row">
                <div className="col-12 col-md-3">
                    <ExpensesFilter
                        onSearch={setKeyword}
                        onCreate={handleCreate}
                        isMobile={isMobile}
                    />
                </div>
                <div className="col-12 col-md-9">
                    <div className="module-table desktop-only">
                        <ExpensesTable
                            data={expenses}
                            loading={loading}
                            page={page}
                            pageSize={pageSize}
                            total={total}
                            keyword={keyword}
                            onDetail={setSelectItem}
                            onDelete={handleDelete}
                            onPageChange={setPage}
                            onPageSizeChange={setPageSize}
                        />
                    </div>
                    <div className="mobile-list">
                        <ExpensesMobileList
                            data={expenses}
                            loading={loading}
                            page={page}
                            pageSize={pageSize}
                            total={total}
                            onDetail={setSelectItem}
                            onPageChange={setPage}
                            onPageSizeChange={setPageSize}
                        />
                    </div>
                </div>
            </div>
            <ExpensesModal
                open={modalOpen}
                editing={editting}
                comboSupplier={comboSupplier}
                supplierDebt={supplierDebt}
                fetchSupplierDebt={fetchSupplierDebt}
                onClose={() => setModalOpen(false)}
                onSubmit={handleSubmit}
            />
            <ExpensesConfirmDelete
                open={confirmOpen}
                item={selectItem}
                onConfirm={handleConfirmDelete}
                onCancel={() => setConfirmOpen(false)}
            />
        </div>
    );
}

export default ExpensesPages;