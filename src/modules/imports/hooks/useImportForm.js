import { useEffect, useState, useCallback } from "react";
import { createImportApi, getListComboManuApi, getListComboProductApi } from "../services/imports.service";

export default function useImportsForm(){
    //search
    const [productKeyword, setProductKeyword] = useState("");

    // Combo Manufacturer - Combo Product
    const [comboManu, setComboManu] = useState([]);
    const [comboProduct, setComboProduct] = useState([]);

    // fetch manufacturer
    const fetchComboManu = useCallback( async () => {
        try{
            const res =  await getListComboManuApi();
            setComboManu(res.data || []);
        }catch(err){
            console.error("fetchComboManu error: ", err);
        }
    }, []);

    // fetch product
    const fetchComboProduct = async () => {
        if(!productKeyword || productKeyword.trim() === ""){
            return;
        }
        try{
            const res =  await getListComboProductApi({
                search: {
                    name: productKeyword
                },
            });
            setComboProduct(res.data || []);
        }catch(err){
            console.error("fetchComboProduct error: ", err);
        }
    };

    useEffect(() => {
        fetchComboManu();
        fetchComboProduct();
    }, [productKeyword]);

    return {
        productKeyword,
        setProductKeyword,
        comboManu,
        comboProduct,
        createImportApi
    };
}