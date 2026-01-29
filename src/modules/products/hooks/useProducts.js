import { useEffect, useState, useCallback } from "react";
import { getProductsApi, createProductApi, updateProductApi, deleteProductApi } from "../services/product.service";

export default function useProducts(){
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [total, setTotal] = useState(0);
    const [keyword, setKeyword] = useState('');

    const [reloadKey, setReloadKey] = useState(0);

    const loadData = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetchProducts({ page, pageSize, keyword });
            setProducts(res.data);
            setTotal(res.total);
        } finally {
            setLoading(false);
        }
    }, [page, pageSize, keyword]);

    useEffect(() => {
        loadData();

    },[loadData, reloadKey]);

    const reload = () =>{
        setReloadKey((k) => k + 1);
    }

    return {
        products, loading, page, pageSize, total, keyword, setPage, setPageSize, setKeyword, reload,
    };
}