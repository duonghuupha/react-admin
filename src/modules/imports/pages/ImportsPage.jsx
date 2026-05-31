import "../import.css";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import useImports from "../hooks/useImports";
import {useToast} from "../../../context/ToastContext";

//import ImportsHeader from "../components/ImportsHeader";
import ImportsFilter from "../components/ImportsFilter";
import ImportsTable from "../components/ImportsTable";
import ImportsMobileList from "../components/ImportsMobileList";

function ImportsPage(){
    const {imports, loading, page, pageSize, total, keyword, keyproduct, setPage, setPageSize, setKeyword, reload, comboManu, createImportApi, updateImportApi, deleteImportApi, getListComboManuApi} = useImports();
    const {toast} = useToast();
    const navigate = useNavigate();
     // 🔥 detect mobile (fix cứng)
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // 🔥 toggle filter mobile
    const [showFilter, setShowFilter] = useState(false);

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
            <div className="row">
                <div className="col-12 col-md-3">
                    <ImportsFilter
                        comboManu={comboManu}
                        onSearch={setKeyword}
                        onCreate={handleCreate}
                        isMobile={isMobile}
                    />
                </div>
                <div className="col-12 col-md-9">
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
            </div>
        </div>
    );
}

export default ImportsPage;