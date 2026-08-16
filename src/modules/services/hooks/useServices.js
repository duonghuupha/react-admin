import { useEffect, useState, useCallback } from "react";
import { getServicesApi, createServicesApi, updateServicesApi, deleteServicesApi } from "../services/services.service";

export default function useServices(){
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(false);

    //pagination
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [total, setTotal] = useState(0);

    //search
    const [keyword, setKeyword] = useState('');

    //reload trigger
    const [reloadKey, setReloadKey] = useState(0);

    //Fetch Services
    const fetchServices = async () => {
        try{
            setLoading(true);
            const res = await getServicesApi({
                page,
                limit: pageSize,
                search: {
                    name: keyword
                },
            });
            setServices(res.data.rows || []);
            setTotal(res.data.pagination.total || 0);
        }catch(err){
            console.error("fetchServices error: ", err);
        }finally{
            setLoading(false);
        }
    };

    const reload = () => {
        setReloadKey((k) => k + 1);
    };

    useEffect(() => {
        fetchServices();
    }, [page, pageSize, keyword, reloadKey]);

    return {
        services,
        loading,
        page,
        pageSize,
        total,
        keyword,
        setPage,
        setPageSize,
        setKeyword,
        reload,
        createServicesApi,
        updateServicesApi,
        deleteServicesApi
    };
}