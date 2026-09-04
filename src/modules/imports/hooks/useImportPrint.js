import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { getImportItemsApi, getImportInfoApi } from "../services/imports.service";

export default function useImportPrint(){
    const {id} = useParams();
    const [products, setProducts] = useState([]);

    const [importInfo, setImportInfo] = useState(null);

    const fetchListImportItem = async (importId) => {
        if(!importId){
            return;
        }
        try{
            const res = await getImportItemsApi(importId);
            setProducts(res.data || []);
        }catch(error){
            console.error("fetchListImportItem error: ", error);
        }
    };

    const fetchImportInfo = async (importId) => {
        if(!importId){
            return;
        }
        try{
            const res = await getImportInfoApi(importId);
            setImportInfo(res.data || '');
        }catch(error){
            console.error("fetchImportInfo error: ", error);
        }
    }

    useEffect(() => {
        fetchListImportItem(id);
        fetchImportInfo(id);
    }, [id]);

    return {id, products, importInfo};
}