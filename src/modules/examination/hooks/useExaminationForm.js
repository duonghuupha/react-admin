import { useEffect, useState, useCallback } from "react";
import { getDatasService } from "../services/examinationForm.service";

export default function useExaminationForm(){
    const [dataService, setDataService] = useState([]);

    const fetchDataService = async () => {
        try{
            const res = await getDatasService();
            setDataService(res.data || []);
        }catch(err){
            console.error("fetchDataService error: ", err);
        }
    }
    useEffect(() => {
        fetchDataService();
    }, [])

    return {
        dataService,
        setDataService,
        fetchDataService
    }
}