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

    const fetchComboCustomer = async () =>{
        try{
            const res = await getListComboCustomer({
                search: {
                    name: customerKeyword
                }
            });
            setComboCustomer(res.data || []);
        }catch(err){    
            console.error("fetchComboCustomer error: ", err);
        }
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
        createCustomerApi
    }
}