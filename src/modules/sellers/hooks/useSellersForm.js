import { useEffect, useState, useCallback } from "react";
import { createSellersApi, getListComboCustomerApi, getListComboProductApi, getDebtCustomerApi, createCustomerApi } from "../services/sellers.service";

export default function useSellersForm(){
    //search
    const [productKeyword, setProductKeyword] = useState("");
    const [customerKeyword, setCustomerKeyword] = useState("");

    // Combo Customer - Combo Product
    const [comboCustomer, setComboCustomer] = useState([]);
    const [comboProduct, setComboProduct] = useState([]);

    // Debt
    const [customerDebt, setCustomerDebt] = useState(0);

    // fetch customer
    const fetchComboCustomer = async () => {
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
    };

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

    const handleCreateCustomer = async(data) => {
        const res = await createCustomerApi(data);
        if(res.status === "success"){
            await fetchComboCustomer("");
        }
        return res;
    }

    useEffect(() => {
        fetchComboCustomer();
    }, [customerKeyword])

    useEffect(() => {
        fetchComboProduct();
    }, [productKeyword]);

    return {
        productKeyword,
        setProductKeyword,
        customerKeyword,
        setCustomerKeyword,
        comboCustomer,
        comboProduct,
        customerDebt,
        fetchCustomerDebt,
        createSellersApi,
        createCustomer: handleCreateCustomer
    };
}