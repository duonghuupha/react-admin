import "../customer.css";

import { useEffect, useState } from "react";
import useCustomer from "../hooks/useCustomer";
import {useToast} from "../../../context/ToastContext";

import CustomerHeader from "../components/CustomerHeader";
import CustomerTable from "../components/CustomerTable";
import CustomerMobileList from "../components/CustomerMobileList";
import CustomerModal from "../components/CustomerModal";
import CustomerConfirmDelete from "../components/CustomerConfirmDelete";

function CustomerPage(){
    const {customer, loadding, page, pageSize, total, keyword, setPage, setPageSize, setKeyword, reload, createCustomerApi, updateCustomerApi, deleteCustomerApi} = useCustomer();
    const [editing, setEditing] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectItem, setSelectItem] = useState(null);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const {toast} = useToast();

    const requiredFields = ["code", "name", "phone"];
    const validateReuired = (data, requiredFields) => {
        return requiredFields.every(key => {
            const value = data[key];
            return value !== "" && value !== null && value !== undefined;
        });
    };

    const handleCreate = () => {
        setEditing(null);
        setModalOpen(true);
    }

    const handleEdit = (item) => {
        setEditing(item);
        setModalOpen(true);
    }

    const handleDeleteClick = (item) => {
        setSelectItem(item);
        setConfirmOpen(true);
    }

    const handleConfirmDelete = async () => {
        const res = await deleteCustomerApi(selectItem.id);
        if(res.status === "success"){
            toast.success("Xóa thông tin khách hàng thành công");
            setConfirmOpen(false);
            setSelectItem(null);
            reload();
        }else{
            toast.error("Xóa thông tin khách hàng không thành công");
            setConfirmOpen(false);
            setSelectItem(null);
        }
    }

    const handleSubmit = async(formData) => {
        if(editing){
            if(!validateReuired(formData, requiredFields)){
                toast.warning("Vui lòng điền đầy đủ thông tin");
                return;
            }
            try{
                await updateCustomerApi(editing.id, formData);
                toast.success("Cập nhật thông tin khách hàng thành công");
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
                await createCustomerApi(formData);
                toast.success("Thêm mới thông tin khách hàng thành công");
                setModalOpen(false);
                reload();
            }catch(error){
                toast.error(error.message);
                return;
            }
        }
    }

    return (
        <div className="module-page">
            {/*Header*/}
            <CustomerHeader
                keyword={keyword}
                onSearch={setKeyword}
                onCreate={handleCreate}
            />
            <div className="module-table desktop-only">
                <CustomerTable
                    data={customer}
                    loading={loadding}
                    page={page}
                    pageSize={pageSize}
                    total={total}
                    onEdit={handleEdit}
                    onDelete={handleDeleteClick}
                    onPageChange={setPage}
                    onPageSizeChange={setPageSize}
                />
            </div>
            <div className="mobile-list">
                <CustomerMobileList
                    data={customer}
                    loading={loadding}
                    page={page}
                    pageSize={pageSize}
                    total={total}
                    onPageChange={setPage}
                    onPageSizeChange={setPageSize}
                    onEdit={handleEdit}
                    onDelete={handleDeleteClick}
                />
            </div>
            <CustomerModal
                open={modalOpen}
                editing={editing}
                onClose={() => setModalOpen(false)}
                onSubmit={handleSubmit}
            />
            <CustomerConfirmDelete
                open={confirmOpen}
                item={selectItem}
                onConfirm={handleConfirmDelete}
                onCancel={() => setConfirmOpen(false)}
            />
        </div>
    );
}

export default CustomerPage;