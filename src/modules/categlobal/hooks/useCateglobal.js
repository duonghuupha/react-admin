import {useEffect, useState, useCallback} from "react";
import {getUnitsApi, createUnitsApi, updateUnitsApi, deleteUnitsApi, getCategoryApi, createCategoryApi, updateCategoryApi, deleteCategoryApi} from "../services/categlobal.service";
import { useAsync } from "react-select/async";

export default function useCateglobal(){
    const [units, setUnits] = useState([]);
    const [loaddingUnits, setLoadingUnits] = useState(false);
    const [pageUnits, setPageUnits] = useState(1);
    const [pageSizeUnits, setPageSizeUnits] = useState(20);
    const [totalUnits, setTotalUnits] = useState(0);
    
    const [category, setCategory] = useState([]);
    const [loaddingCategory, setLoaddingCategory] = useState(false);
    const [pageCategory, setPageCategory] = useState(1);
    const [pageSizeCategory, setPageSizeCategory] = useState(20);
    const [totalCategory, setTotalCategory] = useState(0);

    const fetchUnits = async () => {
        try{
            setLoadingUnits(true);
            const res = await getUnitsApi({
                page: pageUnits,
                limit: pageSizeUnits
            });
            setUnits(res.data.rows || []);
            setTotalUnits(res.data.pagination.total || 0);
        }catch(err){
            console.error("fetchUnits error: ", err);
        }finally{
            setLoadingUnits(false);
        }
    };

    //fetch Category
    const fetchCategory = async () =>{
        try{
            setLoaddingCategory(true);
            const res = await getCategoryApi({
                page: pageCategory,
                limit: pageSizeCategory
            });
            setCategory(res.data.rows || []);
            setTotalCategory(res.data.pagination.total || 0);
        }catch(err){
            console.error("fetchCategory error: ", err);
        }finally{
            setLoaddingCategory(false);
        }
    }

    useEffect(() => {
        fetchUnits();
        fetchCategory();
    }, [pageUnits, pageSizeUnits, pageCategory, pageSizeCategory]);

    return {
        units,
        loaddingUnits,
        pageUnits,
        pageSizeUnits,
        totalUnits,
        setPageUnits,
        setPageSizeUnits,
        category,
        loaddingCategory,
        pageCategory,
        pageSizeCategory,
        totalCategory,
        setPageCategory,
        setPageSizeCategory,
        createUnitsApi,
        updateUnitsApi,
        deleteUnitsApi,
        fetchUnits,
        createCategoryApi,
        updateCategoryApi,
        deleteCategoryApi,
        fetchCategory
    }
}