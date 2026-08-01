import {useState, useEffect} from 'react';
import {getReceiptsApi, createReceiptsApi, updateReceiptsApi, getListComboCustomerApi} from '../services/receipts.service';

export default function useReceipts(){
    const [receipts, setReceipts] = useState([]);
    const [loading, setLoading] = useState(false);

    //pagination
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [total, setTotal] = useState(0);

    //search
    const [keyword, setKeyword] = useState('');

    //Combo Customer
    const [comboCustomer, setComboCustomer] = useState([]);
    const [customerKeyword, setCustomerKeyword] = useState('');

    //reload trigger
    const [reloadKey, setReloadKey] = useState(0);

    //Fetch receipts
    const fetchReceipts = async () => {
        try{
            setLoading(true);
            const res = await getReceiptsApi({
                page,
                limit: pageSize,
                search: {
                    code: keyword.code,
                    customer: keyword.customer,
                    product: keyword.product,
                    date_start: keyword.date_start,
                    date_end: keyword.date_end
                },
            });
            setReceipts(res.data.rows || []);
            setTotal(res.data.pagination.total || 0);
        }catch(err){
            console.error("fetchReceipts error: ", err);
        }finally{
            setLoading(false);
        }
    }

    //Fetch Custoner Combo
    const fetchComboCustomer = async () => {
        try{
            const res = await getListComboCustomerApi({
                search: {
                    name: keyword.customer
                }
            });
            setComboCustomer(res.data || []);
        }catch(err){
            console.error("fetchComboCustomer error: ", err);
        }
    }

    // Use effect to fetch receipts when page, pageSize, keyword, or reloadKey changes
    useEffect(() => {
        fetchReceipts();
    }, [page, pageSize, keyword, reloadKey]);

    // Use effect to fetch combo customer when keyword.customer changes
    useEffect(() => {
        fetchComboCustomer();
    }, [customerKeyword]);

    return {
        receipts,
        loading,
        page,
        setPage,
        pageSize,
        setPageSize,
        total,
        keyword,
        setKeyword,
        comboCustomer,
        customerKeyword,
        setCustomerKeyword,
        reloadKey,
        setReloadKey,
        createReceiptsApi,
        fetchReceipts,
        updateReceiptsApi,
        fetchComboCustomer
    };
}