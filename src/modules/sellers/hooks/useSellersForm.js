import { useEffect, useState, useCallback } from "react";
import { createSellersApi, getListComboCustomerApi, getListComboProductApi, getDebtCustomerApi } from "../services/sellers.service";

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
            const debt = res.data?.debt?.debt || 0;
            setCustomerDebt(Number(debt));
        }catch(err){
            console.error("fetchCustomerDebt error:", err);
            setCustomerDebt(0);
        }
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
        createSellersApi
    };
}