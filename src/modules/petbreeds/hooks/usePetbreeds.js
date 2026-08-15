import { useEffect, useState, useCallback } from "react";
import { getPetbreedsApi, createPetbreedsApi, updatePetbreedsApi, deletePetbreedsApi } from "../services/petbreeds.service";

export default function usePetbreeds(){
    const [petbreeds, setPetbreeds] = useState([]);
    const [loading, setLoading] = useState(false);

    //pagination
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [total, setTotal] = useState(0);

    //search
    const [keyword, setKeyword] = useState('');

    //reload trigger
    const [reloadKey, setReloadKey] = useState(0);

    //Fetch Petbreeds
    const fetchPetbreeds = async () => {
        try{
            setLoading(true);
            const res = await getPetbreedsApi({
                page,
                limit: pageSize,
                search: {
                    name: keyword
                },
            });
            setPetbreeds(res.data.rows || []);
            setTotal(res.data.pagination.total || 0);
        }catch(err){
            console.error("fetchPetbreeds error: ", err);
        }finally{
            setLoading(false);
        }
    };

    const reload = () => {
        setReloadKey((k) => k + 1);
    };

    useEffect(() => {
        fetchPetbreeds();
    }, [page, pageSize, keyword, reloadKey]);

    return {
        petbreeds,
        loading,
        page,
        pageSize,
        total,
        keyword,
        setPage,
        setPageSize,
        setKeyword,
        reload,
        createPetbreedsApi,
        updatePetbreedsApi,
        deletePetbreedsApi
    };
}