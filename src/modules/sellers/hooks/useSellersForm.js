import { useEffect, useState, useCallback } from "react";
import { createSellersApi, getListComboCustomerApi, getListComboProductApi } from "../services/sellers.service";

export default function useSellersForm(){
    //search
    const [productKeyword, setProductKeyword] = useState("");
    const [customerKeyword, setCustomerKeyword] = useState("");

    // Combo Customer - Combo Product
    const [comboCustomer, setComboCustomer] = useState([]);
    const [comboProduct, setComboProduct] = useState([]);

    // fetch customer
    const fetchComboCustomer = useCallback( async () => {
        if(!customerKeyword || customerKeyword.trim() === ""){
            return;
        }
        try{
            const res =  await getListComboCustomerApi({
                search: {
                    name: customerKeyword
                }
            });
            setComboCustomer(res.data || []);
        }catch(err){
            console.error("fetchComboCustomer error: ", err);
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
        fetchComboCustomer();
        fetchComboProduct();
    }, [productKeyword]);

    return {
        productKeyword,
        setProductKeyword,
        customerKeyword,
        setCustomerKeyword,
        comboCustomer,
        comboProduct,
        createSellersApi
    };
}