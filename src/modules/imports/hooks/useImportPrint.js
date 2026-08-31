import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { getImportItemsApi } from "../services/imports.service";

export default function useImportsPrint(){
    const {id} = useParams();
    const [products, setProducts] = useState([]);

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

    useEffect(() => {
        fetchListImportItem(id);
    }, [id]);
    return {id, products}
}