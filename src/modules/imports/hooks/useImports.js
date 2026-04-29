import { useEffect, useState, useCallback } from "react";
import { getImportApi, createImportApi, updateImportApi, deleteImportApi } from "../services/imports.service";

export default function useImports(){
    const [imports, setImports] = useState([]);
    const [loading, setLoading] = useState(false);

    //pagination
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [total, setTotal] = useState(0);

    //search
    const [keyword, setKeyword] = useState('');
    const [productKeyword, setProductKeyword] = useState("");

    //reload trigger
    const [reloadKey, setReloadKey] = useState(0);

    //Fetch imports
    const fetchImports = async () => {
        try{
            setLoading(true);
            const res = await getImportApi({
                page,
                limit: pageSize,
                search: {
                    name: keyword
                },
            });
            setImports(res.data.rows || []);
            setTotal(res.data.pagination.total || 0);
        }catch(err){
            console.error("fetchImports error: ", err);
        }finally{
            setLoading(false);
        }
    };

    const reload = () => {
        setReloadKey((k) => k + 1);
    };

    useEffect(() => {
        fetchImports();
    }, [page, pageSize, keyword, reloadKey]);

    return {
        imports,
        loading,
        page,
        pageSize,
        total,
        keyword,
        setPage,
        setPageSize,
        setKeyword,
        reload,
        createImportApi,
        updateImportApi,
        deleteImportApi
    };
}