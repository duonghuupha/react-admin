import "../receipts.css";

import { useState, useEffect } from "react";

import useReceipts from "../hooks/useReceipts";
import { useToast } from "../../../context/ToastContext";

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
    const [editting, setEditting] = useSate(null);
    const [modalOpen, setModalOpen] = useSate(false);
    const [selectItem, setSelectItem] = useSate(null);
    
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
        console.log("Submit");
    }
    
    return (
        <div className="module-page"></div>
    );
}

export default ReceiptsPage;