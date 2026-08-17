import "../supplier.css";

import { useEffect, useState } from "react";
import useSupplier from '../hooks/useSupplier';
import {useToast} from "../../../context/ToastContext";

import SupplierHeader from "../components/SupplierHeader";
import SupplierTable from "../components/SupplierTable";
import SupplierMobileList from "../components/SupplierMobileList";
import SupplierModal from "../components/SupplierModal";
import SupplierConfirmDelete from "../components/SupplierConfirmDelete";

function SupplierPages(){
    const {supplier, loading, page, pageSize, total, keyword, setPage, setPageSize, setKeyword, reload, createSupplierApi, updateSupplierApi, deleteSupplierApi} = useSupplier();
    const [editing, setEditing] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectItem, setSelectItem] = useState(null);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const {toast} = useToast();

    const requiredFields = ["name", "phone", "address"];
    const validateReuired = (data, requiredFields) => {
        return requiredFields.every(key => {
            const value = data[key];
            return value !== "" && value !== null && value !== undefined;
        });
    };

    const handleCreate = () => {
        setEditing(null);
        setModalOpen(true);
    };

    const handleEdit = (item) => {
        setEditing(item);
        setModalOpen(true);
    }

    const handleDeleteCLick = (item) => {
        setSelectItem(item);
        setConfirmOpen(true);
    }

    const handleConfirmDelete = async () => {
        const res = await deleteSupplierApi(selectItem.id);
        if(res.status === "success"){
            toast.success("Xóa nhà cung cấp thành công");
            setConfirmOpen(false);
            setSelectItem(null);
            reload();
        }else{
            toast.error("Xóa nhà cung cấp không thành công");
            setConfirmOpen(false);
            setSelectItem(null);
        }
    }

    const handleSubmit = async (formData) => {
        if (editing){
            if(!validateReuired(formData, requiredFields)){
                toast.warning("Vui lòng điền đầy đủ thông tin");
                return;
            }
            try{
                await updateSupplierApi(editing.id, formData);
                toast.success("Cập nhật nhà cung cấp thành công");
                setModalOpen(false);
                reload();
            }catch(error){
                toast.error(error.message);
                return;
            }
        }else{
            if(!validateReuired(formData, requiredFields)){
                toast.warning("Vui lòng điền đầy đủ thông tin");
                return;
            }
            try{
                await createSupplierApi(formData);
                toast.success("Thêm nhà cung cấp thành công");
                setModalOpen(false);
                reload();
            }catch(error){
                toast.error(error.message);
                return;
            }
        }
    }

    return(
        <div className="module-page">
            {/*Header*/}
            <SupplierHeader
                keyword={keyword}
                onSearch={setKeyword}
                onCreate={handleCreate}
            />
            <div className="module-table desktop-only">
                <SupplierTable
                    data={supplier}
                    loading={loading}
                    page={page}
                    pageSize={pageSize}
                    total={total}
                    onEdit={handleEdit}
                    onDelete={handleDeleteCLick}
                    onPageChange={setPage}
                    onPageSizeChange={setPageSize}
                />
            </div>
            <div className="mobile-list">
                <SupplierMobileList
                    data={supplier}
                    loading={loading}
                    page={page}
                    pageSize={pageSize}
                    total={total}
                    onPageChange={setPage}
                    onPageSizeChange={setPageSize}
                    onEdit={handleEdit}
                    onDelete={handleDeleteCLick}
                />
            </div>
            <SupplierModal
                open={modalOpen}
                editing={editing}
                onClose={() => setModalOpen(false)}
                onSubmit={handleSubmit}
            />
            <SupplierConfirmDelete
                open={confirmOpen}
                item={selectItem}
                onConfirm={handleConfirmDelete}
                onCancel={() => setConfirmOpen(false)}
            />
        </div>
    );
}

export default SupplierPages;