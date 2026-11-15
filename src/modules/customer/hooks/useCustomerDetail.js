import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCustomerHistoryApi, getCustomerInfoApi, getDebtCustomerApi } from "../services/customerDetail.service";

export default function useCustomerDetail(){
    const {id} = useParams();
    const [customerInfo, setCustomerInfo] = useState(null);

    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);
    const [customerDebt, setCustomerDebt] = useState(0);

    //pagination
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [total, setTotal] = useState(0);

    //search
    const [keyword, setKeyword] = useState('');

    //reload trigger
    const [reloadKey, setReloadKey] = useState(0);

    const fetchCustomerInfo = async (customerId) => {
        if(!customerId){
            return;
        }

        try{
            const res = await getCustomerInfoApi(customerId);
            setCustomerInfo(res.data || null);
        }catch(error){
            console.error ("fetchCustomerInfo error: ", error);
        }
    };

    const fetchCustomerHistory = async (customerId) => {
        if(!customerId){
            return;
        }
        try{
            setLoading(true);
            const res = await getCustomerHistoryApi(customerId, {
                page,
                limit: pageSize,
                search: {
                    code: keyword.code,
                    date_start: keyword.date_start,
                    date_end: keyword.date_end
                },
            });
            setHistory(res.data.rows || []);
            setTotal(res.data.pagination.total || 0);
        }catch(error){
            console.error("fetchCustomerHistory error: ", error);
        }finally{
            setLoading(false);
        }
    }

    const fetchCustomerDebt = async (customerId) => {
        if(!customerId) return;
        try{
            const res = await getDebtCustomerApi(customerId);
            const debt = res.data;
            setCustomerDebt(debt);
        }catch(err){
            console.error("fetchCustomerDebt error:", err);
            setCustomerDebt(0);
        }
    }

    const reload = () => {
        setReloadKey((k) => k + 1);
    }

    useEffect(() => {
        fetchCustomerInfo(id);
    }, [id]);

    useEffect(() => {
        fetchCustomerDebt(id);
    }, [id]);

    useEffect(() => {
        fetchCustomerHistory(id);
    }, [page, pageSize, keyword, reloadKey])

    return {
        id, customerInfo, history, loading, page, pageSize, total, keyword, setPage, setPageSize, setKeyword, reload, fetchCustomerDebt, customerDebt
    }
}
