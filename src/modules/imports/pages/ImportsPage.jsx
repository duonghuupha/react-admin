import "../import.css";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import useImports from "../hooks/useImports";
import {useToast} from "../../../context/ToastContext";

import ImportsHeader from "../components/ImportsHeader";
import ImportsTable from "../components/ImportsTable";
import ImportsMobileList from "../components/ImportsMobileList";

function ImportsPage(){
    const {imports, loading, page, pageSize, total, keyword, keyproduct, setPage, setPageSize, setKeyword, reload, comboManu, comboProduct, createImportApi, updateImportApi, deleteImportApi} = useImports();
    const {toast} = useToast();
    const navigate = useNavigate();

    const handleCreate = () =>{
        navigate('/imports/create');
    }

    const handleEdit = (item) => {
        console.log('Update');
    }

    const handleDeleteClick = (item) => {
        console.log("Delete");
    }

    const handleConfirmDelete = () => {
        console.log("Confirm Delete");
    }

    return (
        <div className="module-page">
            <ImportsHeader
                keyword={keyword}
                onSearch={setKeyword}
                onCreate={handleCreate}
            />
            <div className="module-table desktop-only">
                <ImportsTable
                    data={imports}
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
            <div className="mobile-list">
                <ImportsMobileList
                    data={imports}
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
    );
}

export default ImportsPage;