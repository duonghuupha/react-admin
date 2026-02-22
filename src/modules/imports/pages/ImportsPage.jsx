import "../import.css";

import { useState } from "react";
import useImports from "../hooks/useImports";
import {useToast} from "../../../context/ToastContext";

import ImportsHeader from "../components/ImportsHeader";
import ImportsTable from "../components/ImportsTable";

function ImportsPage(){
    const {imports, loading, page, pageSize, total, keyword, setPage, setPageSize, setKeyword, reload, comboManu, comboProduct, createImportApi, updateImportApi, deleteImportApi} = useImports();
    const {toast} = useToast();

    const handleCreate = () =>{
        console.log('Create');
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

    const handleSubmit = () => {
        console.log("Submit");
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

            </div>
        </div>
    );
}

export default ImportsPage;