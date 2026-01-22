import { use, useEffect, useState } from "react";
import { fetchProducts } from "../services/product.service";

export function useProducts(){
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [total, setTotal] = useState(0);

    const [keyword, setKeyword] = useState('');

    useEffect(() => {
        loadData();

    },[page, pageSize, keyword]);

    async function loadData(){
        console.log(page)
        setLoading(true);
        const res = await fetchProducts({page, pageSize, keyword});
        setProducts(res.data);
        setTotal(res.total);
        setLoading(false);
    }

    return {
        products, loading, page, pageSize, total, keyword, setPage, setPageSize, setKeyword,
    };
}