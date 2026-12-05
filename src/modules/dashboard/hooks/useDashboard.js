import { useEffect, useState } from "react";
import { getCustomerApi, createCustomerApi, updateCustomerApi, deleteCustomerApi } from "../services/customer.service";

export default function useDashboard(){
    const [dashboard, setDashboard] = useState([]);
    const [loading, setLoading] = useState(false);

    //pagination
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [total, setTotal] = useState(0);

    //search
    const [keyword, setKeyword] = useState('');

    //reload trigger
    const [reloadKey, setReloadKey] = useState(0);

    //Fetch customer
    const fetchCuctomer = async () => {
        try{
            setLoading(true);
            const res = await getCustomerApi({
                page,
                limit: pageSize,
                search: {
                    name: keyword
                },
            });
            setCustomer(res.data.rows || []);
            setTotal(res.data.pagination.total || 0);
        }catch(err){
            console.error("fetchCustomer error: ", err);
        }finally{
            setLoading(false);
        }
    };

    const reload = () => {
        setReloadKey((k) => k + 1);
    };

    useEffect(() => {
        fetchCuctomer();
    }, [page, pageSize, keyword, reloadKey]);

    return {
        customer,
        loading,
        page,
        pageSize,
        total,
        keyword,
        setPage,
        setPageSize,
        setKeyword,
        reload,
        createCustomerApi,
        updateCustomerApi,
        deleteCustomerApi
    };
}