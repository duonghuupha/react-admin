import { useEffect, useState, useCallback } from "react";
import { getProductsApi, createProductApi, updateProductApi, deleteProductApi, getListComboUnitsApi, getListComboCateApi } from "../services/product.service";

export default function useProducts(){
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    //pagination
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [total, setTotal] = useState(0);

    //search
    const [keyword, setKeyword] = useState('');

    //reload trigger
    const [reloadKey, setReloadKey] = useState(0);

    // Combo Units - Category
    const [comboUnits, setComboUnits] = useState([]);
    const [comboCategories, setComboCategories] = useState([]);

    //Fetch products
    const fetchProducts = async () => {
        try{
            setLoading(true);
            const res = await getProductsApi({
                page,
                limit: pageSize,
                search: {
                    name: keyword,
                    code: ""
                },
            });
            setProducts(res.data.rows || []);
            setTotal(res.data.pagination.total || 0);
        }catch(err){
            console.error("fetchProducts error: ", err);
        }finally{
            setLoading(false);
        }
    };

    // fetch unit
    const fetchComboUnits = useCallback( async () => {
        try{
            const res =  await getListComboUnitsApi();
            setComboUnits(res.data || []);
        }catch(err){
            console.error("fetchComboUnits error: ", err);
        }
    }, []);

    // fetch category
    const fetchComboCategories = useCallback( async () => {
        try{
            const res =  await getListComboCateApi();
            setComboCategories(res.data || []);
        }catch(err){
            console.error("fetchComboCategories error: ", err);
        }
    }, []);

    const reload = () => {
        setReloadKey((k) => k + 1);
    };

    useEffect(() => {
        fetchProducts();
        fetchComboCategories();
        fetchComboUnits();
    }, [page, pageSize, keyword, reloadKey]);

    return {
        products,
        loading,
        page,
        pageSize,
        total,
        keyword,
        setPage,
        setPageSize,
        setKeyword,
        reload,
        comboUnits,
        comboCategories,
        createProductApi,
        updateProductApi,
        deleteProductApi
    };
}