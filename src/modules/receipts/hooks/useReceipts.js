import {useState, useEffect} from 'react';
import {getReceiptsApi, createReceiptsApi, updateReceiptsApi, deleteReceiptsApi ,getListComboCustomerApi, getDebtCustomerApi} from '../services/receipts.service';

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

    //Debt Customer
    const [customerDebt, setCustomerDebt] = useState(0);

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
                    name: customerKeyword
                }
            });
            setComboCustomer(res.data || []);
        }catch(err){
            console.error("fetchComboCustomer error: ", err);
        }
    }
    
    //Fetch Customer Debt
    const fetchCustomerDebt = async (customerId) => {
        if(!customerId) return;
        try{
            const res = await getDebtCustomerApi(customerId);
            const debt = res.data;
            setCustomerDebt(debt);
            return debt;
        }catch(err){
            console.error("fetchCustomerDebt error:", err);
            setCustomerDebt(0);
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
        customerDebt,
        reloadKey,
        setReloadKey,
        createReceiptsApi,
        fetchReceipts,
        updateReceiptsApi,
        deleteReceiptsApi,
        fetchComboCustomer,
        fetchCustomerDebt
    };
}