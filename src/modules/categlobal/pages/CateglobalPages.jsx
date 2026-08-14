import "../categlobal.css";

import { use, useEffect, useState } from "react";
import useCateglobal from "../hooks/useCateglobal";
import { useToast } from "../../../context/ToastContext";

import CateglobalTable_Units from "../components/CateglobalTable_Units";
import CateglobalHeader_Units from "../components/CateglobalHeader_Units";

import CateglobalTable_Category from "../components/CateglobalTable_Category";
import CateglobalHeader_Category from "../components/CateglobalHeader_Category";

import CateglobalModal from "../components/CateglobalModal";
import DesktopOnly from "../../../components/DesktopOnly";
import CateglobalConfirmDelete from "../components/CateglobalConfirmDelete";

function CateGlobal(){
    const {units, loaddingUnits, pageUnits, pageSizeUnits, totalUnits, setPageUnits, setPageSizeUnits, category, loaddingCategory, pageCategory, pageSizeCategory, totalCategory, setPageCategory, setPageSizeCategory, createUnitsApi, updateUnitsApi, deleteUnitsApi, fetchUnits, createCategoryApi, updateCategoryApi, deleteCategoryApi, fetchCategory} = useCateglobal();
    const [editting, setEditting] = useState(null);
    const [modalOpen, setModelOpen] = useState(false);
    const [selectItem, setSelectItem] = useState(null);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const {toast} = useToast();
    const [typeModal, setTypeModal] = useState(0); // 0 la Units 1 la Category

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
        setEditting(null);
        setModelOpen(true);
        setTypeModal(0);
    }

    const handleEdit_Units = (item) =>{
        setEditting(item);
        setModelOpen(true);
        setTypeModal(0)
    }

    const handleDeleteClick_Units = (item) => {
        setSelectItem(item);
        setConfirmOpen(true);
        setTypeModal(0)
    }

    const handelConfirmDelete_Units = async () => {
        const res = await deleteUnitsApi(selectItem.id);
        if(res.status === "success"){
            toast.success("Xóa đơn vị tính thành công");
            setConfirmOpen(false);
            setSelectItem(null);
            fetchUnits();
        }else{
            toast.error("Xóa đơn vị tính không thành công");
            setConfirmOpen(false);
            setSelectItem(null);
        }
    }

    const handleSubmit_Units = async (formData) => {
        if(editting){
            if(!validateRequired_Units(formData, requireFields_Units)){
                toast.warning("Vui lòng điền đầy đủ thông tin");
                return;
            }
            try{
                await updateUnitsApi(editting.id, formData);
                toast.success("Cập nhật đơn vị tính thành công");
                setModelOpen(false);
                fetchUnits();
            }catch(error){
                toast.error(error.message);
                return;
            }
        }else{
            if(!validateRequired_Units(formData, requireFields_Units)){
                toast.warning("Vui lòng điền đầy đủ thông tin");
                return;
            }
            try{
                await createUnitsApi(formData);
                toast.success("Thêm mới đơn vị tính thành công");
                setModelOpen(false);
                fetchUnits();
            }catch(error){
                toast.error(error.message);
                return;
            }
        }
    }
////////////////////////////////////////////////////////////////////////////////////////////
    const handleCreate_Category = () =>{
        setEditting(null);
        setModelOpen(true);
        setTypeModal(1);
    }

    const handleEdit_Category = (item) =>{
        setEditting(item);
        setModelOpen(true);
        setTypeModal(1);
    }

    const handleDeleteClick_Category = (item) => {
        setSelectItem(item);
        setConfirmOpen(true);
        setTypeModal(1);
    }

    const handelConfirmDelete_Category = async () => {
        const res = await deleteCategoryApi(selectItem.id);
        if(res.status === "success"){
            toast.success("Xóa loại sản phẩm thành công");
            setConfirmOpen(false);
            setSelectItem(null);
            fetchCategory();
        }else{
            toast.error("Xóa loại sản phẩm không thành công");
            setConfirmOpen(false);
            setSelectItem(null);
        }
    }

    const handleSubmit_Category = async (formData) => {
        if(editting){
            if(!validateRequired_Category(formData, requiredFields_Category)){
                toast.warning("Vui lòng điền đầy đủ thông tin");
                return;
            }
            try{
                await updateCategoryApi(editting.id, formData);
                toast.success("Cập nhật loại sản phẩm thành công");
                setModelOpen(false);
                fetchCategory();
            }catch(error){
                toast.error(error.message);
                return;
            }
        }else{
            if(!validateRequired_Category(formData, requiredFields_Category)){
                toast.warning("Vui lòng điền đầy đủ thông tin");
                return;
            }
            try{
                await createCategoryApi(formData);
                toast.success("Thêm mới loại sản phẩm thành công");
                setModelOpen(false);
                fetchCategory();
            }catch(error){
                toast.error(error.message);
                return;
            }
        }
    }
////////////////////////////////////////////////////////////////////////////////////////////
    return(
        <DesktopOnly>
            <div className="module-page">
                <div className="row">
                    <div className="col-12 col-md-6">
                        <CateglobalHeader_Units
                            onCreate={handleCreate_Units}
                        />
                        <div className="module-table desktop-only">
                            <CateglobalTable_Units
                                data={units}
                                loadding={loaddingUnits}
                                page={pageUnits}
                                pageSize={pageSizeUnits}
                                total={totalUnits}
                                onEdit={handleEdit_Units}
                                onDelete={handleDeleteClick_Units}
                                onPageChange={setPageUnits}
                                onPageSizeChange={setPageSizeUnits}
                            />
                        </div>
                    </div>
                    <div className="col-12 col-md-6">
                        <CateglobalHeader_Category
                            onCreate={handleCreate_Category}
                        />
                        <div className="module-table desktop-only">
                            <CateglobalTable_Category
                                data={category}
                                loadding={loaddingCategory}
                                page={pageCategory}
                                pageSize={pageSizeCategory}
                                total={totalCategory}
                                onEdit={handleEdit_Category}
                                onDelete={handleDeleteClick_Category}
                                onPageChange={setPageCategory}
                                onPageSizeChange={setPageSizeCategory}
                            />
                        </div>
                    </div>
                </div>
                <CateglobalModal
                    open={modalOpen}
                    editing={editting}
                    title_label={typeModal}
                    onClose={() => setModelOpen(false)}
                    onSubmit={typeModal === 0 ? handleSubmit_Units : handleSubmit_Category}
                />
                <CateglobalConfirmDelete
                    open={confirmOpen}
                    item={selectItem}
                    title_label={typeModal}
                    onConfirm={typeModal === 0 ? handelConfirmDelete_Units : handelConfirmDelete_Category}
                    onCancel={() => setConfirmOpen(false)}
                />
            </div>
        </DesktopOnly>
    );
}

export default CateGlobal;