import { useEffect, useState, useCallback } from "react";
import { getSupplierApi, createSupplierApi, updateSupplierApi, deleteSupplierApi } from "../services/supplier.service";

export default function useSupplier(){
    const [supplier, setSupplier] = useState([]);
    const [loading, setLoading] = useState(false);

    //pagination
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [total, setTotal] = useState(0);

    //search
    const [keyword, setKeyword] = useState('');

    //reload trigger
    const [reloadKey, setReloadKey] = useState(0);

    //Fetch supplier
    const fetchSupplier = async () => {
        try{
            setLoading(true);
            const res = await getSupplierApi({
                page,
                limit: pageSize,
                search: {
                    name: keyword
                },
            });
            setSupplier(res.data.rows || []);
            setTotal(res.data.pagination.total || 0);
        }catch(err){
            console.error("fetchSupplier error: ", err);
        }finally{
            setLoading(false);
        }
    };

    const reload = () => {
        setReloadKey((k) => k + 1);
    };

    useEffect(() => {
        fetchSupplier();
    }, [page, pageSize, keyword, reloadKey]);

    return {
        supplier,
        loading,
        page,
        pageSize,
        total,
        keyword,
        setPage,
        setPageSize,
        setKeyword,
        reload,
        createSupplierApi,
        updateSupplierApi,
        deleteSupplierApi
    };
}