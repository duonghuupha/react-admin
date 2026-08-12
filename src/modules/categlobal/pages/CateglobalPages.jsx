import "../categlobal.css";

import { use, useEffect, useState } from "react";
import useCateglobal from "../hooks/useCateglobal";
import { useToast } from "../../../context/ToastContext";

function CateGlobal(){
    const {units, laddingUnits, pageUnits, pageSizeUnits, totalUnits, setPageUnits, setPageSizeUnits, category, loaddingCategory, pageCategory, pageSizeCategory, totalCategory, setPageCategory, setPageSizeCategory, createUnitsApi, updateUnitsApi, deleteUnitsApi, fetchUnits, createCategoryApi, updateCategoryApi, deleteCategoryApi, fetchCategory} = useCateglobal();
    const [editUnits, setEditUnits] = useState(null);
    const [modalOpen, setModelOpen] = useState(false);
    const [selectItem, setSelectItem] = useState(null);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const {toast} = useToast();

    const requireFields_Units = ["name"];
    const validateRequired_Units = (data, requireFields_Units) => {
        return requireFields_Units.every(key => {
            const value = data[key];
            return value !== "" && value !== null && value !== undefined;
        });
    };

    const requiredFields_Category = ["name"];
    const validateRequired_Category = (data, requiredFields_Category) => {
        return requiredFields_Category.every(key => {
            const value = data[key];
            return value !== "" && value !== null && value !== undefined;
        });
    };
///////////////////////////////////////////////////////////////////////////////////////////
    const handleCreate_Units = () =>{
        setEditUnits(null);
        setModelOpen(true);
    }

    const handleEdit_Units = (item) =>{
        setEditUnits(item);
        setModelOpen(true);
    }

    const handleDeleteClick_Units = (item) => {
        setSelectItem(item);
        setConfirmOpen(true);
    }

    const handelConfirmDelete_Units = async () => {
        const res = await deleteUnitsApi(selectItem.id);
        if(res.status === "success"){
            toast.success("Xoa don vi tinh thanh cong");
            setConfirmOpen(false);
            setSelectItem(null);
            fetchUnits();
        }else{
            toast.error("Xoa don vi tinh khong thanh cong");
            setConfirmOpen(false);
            setSelectItem(null);
        }
    }

    const handleSubmit_Units = async (formData_Units) => {
        if(editUnits){
            if(!validateRequired_Units(formData_Units, requireFields_Units)){
                toast.warning("Vui long dien du thong tin");
                return;
            }
        }
    }
////////////////////////////////////////////////////////////////////////////////////////////
    return(
        <></>
    );
}

export default CateGlobal;