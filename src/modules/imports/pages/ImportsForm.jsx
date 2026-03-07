import "../import.css";

import { useState } from "react";
import useImports from "../hooks/useImports";
import {useToast} from "../../../context/ToastContext";

function ImportsForm(){
    const {imports, loading, page, pageSize, total, keyword, setPage, setPageSize, setKeyword, reload, comboManu, comboProduct, createImportApi, updateImportApi, deleteImportApi} = useImports();
    const {toast} = useToast();

    return (
        <div></div>
    );
}

export default ImportsForm;