import "../petbreeds.css";

import { useEffect, useState } from "react";
import usePetbreeds from '../hooks/usePetbreeds';
import {useToast} from "../../../context/ToastContext";

import PetbreedsHeader from "../components/PetbreedsHeader";
import PetbreedsTable from "../components/PetbreedsTable";
import PetbreedsMobileList from "../components/PetbreedsMobileList";
import PetbreedsModal from "../components/PetbreedsModal";
import PetbreedsConfirmDelete from "../components/PetbreedsConfirmDelete";

function PetbreedsPage(){
    const {petbreeds, loading, page, pageSize, total, keyword, setPage, setPageSize, setKeyword, reload, createPetbreedsApi, updatePetbreedsApi, deletePetbreedsApi} = usePetbreeds();
    const [editing, setEditing] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectItem, setSelectItem] = useState(null);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const {toast} = useToast();

    const requiredFields = ["name", "species"];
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
        const res = await deletePetbreedsApi(selectItem.id);
        if(res.status === "success"){
            toast.success("Xóa giong thu cung thành công");
            setConfirmOpen(false);
            setSelectItem(null);
            reload();
        }else{
            toast.error("Xóa giong thu cung không thành công");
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
                await updatePetbreedsApi(editing.id, formData);
                toast.success("Cập nhật giong thu cung thành công");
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
                await createPetbreedsApi(formData);
                toast.success("Thêm giong thu cung thành công");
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
            <PetbreedsHeader
                keyword={keyword}
                onSearch={setKeyword}
                onCreate={handleCreate}
            />
            <div className="module-table desktop-only">
                <PetbreedsTable
                    data={petbreeds}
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
                <PetbreedsMobileList
                    data={petbreeds}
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
            <PetbreedsModal
                open={modalOpen}
                editing={editing}
                onClose={() => setModalOpen(false)}
                onSubmit={handleSubmit}
            />
            <PetbreedsConfirmDelete
                open={confirmOpen}
                item={selectItem}
                onConfirm={handleConfirmDelete}
                onCancel={() => setConfirmOpen(false)}
            />
        </div>
    );
}

export default PetbreedsPage;