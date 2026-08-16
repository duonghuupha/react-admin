import "../services.css";

import { useEffect, useState } from "react";
import useServices from '../hooks/useServices';
import {useToast} from "../../../context/ToastContext";

import ServicesHeader from "../components/ServicesHeader";
import ServicesTable from "../components/ServicesTable";
import ServicesMobileList from "../components/ServicesMobileList";
import ServicesModal from "../components/ServicesModal";
import ServicesConfirmDelete from "../components/ServicesConfirmDelete";

function ServicesPages(){
    const {services, loading, page, pageSize, total, keyword, setPage, setPageSize, setKeyword, reload, createServicesApi, updateServicesApi, deleteServicesApi} = useServices();
    const [editing, setEditing] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectItem, setSelectItem] = useState(null);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const {toast} = useToast();

    const requiredFields = ["code", "name", "type", "price", "duration"];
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
        const res = await deleteServicesApi(selectItem.id);
        if(res.status === "success"){
            toast.success("Xóa dịch vụ thành công");
            setConfirmOpen(false);
            setSelectItem(null);
            reload();
        }else{
            toast.error("Xóa dịch vụ không thành công");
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
                await updateServicesApi(editing.id, formData);
                toast.success("Cập nhật dịch vụ thành công");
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
                await createServicesApi(formData);
                toast.success("Thêm dịch vụ thành công");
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
            <ServicesHeader
                keyword={keyword}
                onSearch={setKeyword}
                onCreate={handleCreate}
            />
            <div className="module-table desktop-only">
                <ServicesTable
                    data={services}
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
                <ServicesMobileList
                    data={services}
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
            <ServicesModal
                open={modalOpen}
                editing={editing}
                onClose={() => setModalOpen(false)}
                onSubmit={handleSubmit}
            />
            <ServicesConfirmDelete
                open={confirmOpen}
                item={selectItem}
                onConfirm={handleConfirmDelete}
                onCancel={() => setConfirmOpen(false)}
            />
        </div>
    );
}

export default ServicesPages;