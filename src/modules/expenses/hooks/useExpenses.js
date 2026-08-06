import {useState, useEffect} from 'react';
import {getExpensesApi, createExpensesApi, updateExpensesApi, deleteExpensesApi, getListComboSupplierApi, getDebtSupplierApi} from '../services/expenses.service';

export default function useExpenses(){
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(false);

    //pagination
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [total, setTotal] = useState(0);

    //search
    const [keyword, setKeyword] = useState({
        code: '',
        supplier_id: '',
        date_start: '',
        date_end: ''
    });

    //Combo Supplier
    const [comboSupplier, setComboSupplier] = useState([]);

    //DEBT Supplier
    const [supplierDebt, setSupplierDebt] = useState(0);

    //reload trigger
    const [reloadKey, setReloadKey] = useState(0);

    //Fetch expenses
    const fetchExpenses = async () => {
        try{
            setLoading(true);
            const res = await getExpensesApi({
                page,
                limit: pageSize,
                search: {
                    code: keyword.code,
                    supplier_id: keyword.supplier_id,
                    date_start: keyword.date_start,
                    date_end: keyword.date_end
                },
            });
            setExpenses(res.data.rows || []);
            setTotal(res.data.pagination.total || 0);
        }catch(err){
            console.error("fetchExpenses error: ", err);
        }finally{
            setLoading(false);
        }
    }

    //Fetch Supplier Combo
    const fetchComboSupplier = async () => {
        try{
            const res = await getListComboSupplierApi();
            setComboSupplier(res.data || []);
        }catch(err){
            console.error("fetchComboSupplier error: ", err);
        }
    }

    //Fetch Supplier Debt
    const fetchSupplierDebt = async (supplierId) => {
        try{
            const res = await getDebtSupplierApi(supplierId);
            setSupplierDebt(res.data || 0);
            return res.data;
        }catch(err){
            console.error("fetchSupplierDebt error: ", err);
        }
    }

    //Use effect to fetch expenses when page, pageSize, keyword, or reloadKey changes
    useEffect(() => {
        fetchExpenses();
        fetchComboSupplier();
    }, [page, pageSize, keyword, reloadKey]);

    return {
        expenses,
        loading,
        page,
        setPage,
        pageSize,
        setPageSize,
        total,
        keyword,
        setKeyword,
        comboSupplier,
        supplierDebt,
        fetchSupplierDebt,
        reloadKey,
        setReloadKey,
        fetchExpenses,
        updateExpensesApi,
        createExpensesApi,
        deleteExpensesApi
    }
}