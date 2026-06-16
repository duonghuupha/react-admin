import { useEffect, useState, useCallback } from "react";
import { getImportApi, createImportApi, updateImportApi, deleteImportApi, getImportItemsApi, getListComboManuApi } from "../services/imports.service";

export default function useImports(){
    const [imports, setImports] = useState([]);
    const [loading, setLoading] = useState(false);

    //pagination
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [total, setTotal] = useState(0);

    //search
    const [keyword, setKeyword] = useState({
        supplier_id: '',
        date: '',
        product: '',
    });
    const [productKeyword, setProductKeyword] = useState("");

    // Combo Manufacturer - Combo Product
    const [comboManu, setComboManu] = useState([]);

    // Detail Imports
    const [importItems, setImportItems] = useState([]);

    //reload trigger
    const [reloadKey, setReloadKey] = useState(0);

    // fetch manufacturer
    const fetchComboManu = useCallback( async () => {
        try{
            const res =  await getListComboManuApi();
            setComboManu(res.data || []);
        }catch(err){
            console.error("fetchComboManu error: ", err);
        }
    }, []);

    // fetch import items
    const fetchImportItems = useCallback( async (importId) => {
        try{
            const res = await getImportItemsApi(importId);
            setImportItems(res.data || []);
        }catch(err){
            console.error("fetchImportItems error: ", err);
        }
    }, []);

    //Fetch imports
    const fetchImports = async () => {
        try{
            setLoading(true);
            const res = await getImportApi({
                page,
                limit: pageSize,
                search: {
                    supplier_id: keyword.supplier_id,
                    created_at: keyword.date,
                    product: keyword.product,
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
        fetchComboManu();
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
        comboManu,
        importItems,
        fetchImportItems,
        createImportApi,
        updateImportApi,
        deleteImportApi,
        getListComboManuApi
    };
}