import { useEffect, useState, useCallback } from "react";
import { getImportApi, createImportApi, updateImportApi, deleteImportApi, getListComboManuApi, getListComboProductApi } from "../services/imports.service";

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

    // Combo Manufacturer - Combo Product
    const [comboManu, setComboManu] = useState([]);
    const [comboProduct, setComboProduct] = useState([]);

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

    // fetch manufacturer
    const fetchComboManu = useCallback( async () => {
        try{
            const res =  await getListComboManuApi();
            setComboManu(res.data || []);
        }catch(err){
            console.error("fetchComboManu error: ", err);
        }
    }, []);

    // fetch product
    const fetchComboProduct = async () => {
        if(!productKeyword || productKeyword.trim() === ""){
            return;
        }
        try{
            const res =  await getListComboProductApi({
                search: {
                    name: productKeyword
                },
            });
            setComboProduct(res.data || []);
        }catch(err){
            console.error("fetchComboProduct error: ", err);
        }
    };

    const reload = () => {
        setReloadKey((k) => k + 1);
    };

    useEffect(() => {
        fetchImports();
        fetchComboManu();
        fetchComboProduct();
    }, [page, pageSize, keyword, productKeyword, reloadKey]);

    return {
        imports,
        loading,
        page,
        pageSize,
        total,
        keyword,
        productKeyword,
        setPage,
        setPageSize,
        setKeyword,
        setProductKeyword,
        reload,
        comboManu,
        comboProduct,
        createImportApi,
        updateImportApi,
        deleteImportApi
    };
}