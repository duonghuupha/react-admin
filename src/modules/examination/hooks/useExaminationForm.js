import { useEffect, useState, useCallback } from "react";
import { getDatasService, createCustomerApi, getListComboCustomer } from "../services/examinationForm.service";

export default function useExaminationForm(){
    const [dataService, setDataService] = useState([]);

    //combo Customer
    const [comboCustomer, setComboCustomer] = useState([]);
    const [customerKeyword, setCustomerKeyword] = useState("");

    const fetchDataService = async () => {
        try{
            const res = await getDatasService();
            setDataService(res.data || []);
        }catch(err){
            console.error("fetchDataService error: ", err);
        }
    }

    const fetchComboCustomer = async (keyword = customerKeyword) =>{
        try{
            const res = await getListComboCustomer({
                search: {
                    name: keyword
                }
            });
            const data = res.data || [];
            setComboCustomer(res.data || []);
            return data;
        }catch(err){    
            console.error("fetchComboCustomer error: ", err);
            return [];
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
        fetchDataService();
    }, [])

    useEffect(() => {
        fetchComboCustomer();
    }, [customerKeyword])

    return {
        dataService,
        setDataService,
        fetchDataService,
        comboCustomer,
        customerKeyword,
        setCustomerKeyword,
        createCustomer: handleCreateCustomer
    }
}