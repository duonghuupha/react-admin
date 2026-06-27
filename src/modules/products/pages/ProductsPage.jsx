import "../products.css";

import { useEffect, useState } from "react";
import useProducts from '../hooks/useProducts';
import {useToast} from "../../../context/ToastContext";

import ProductsHeader from "../components/ProductHeader";
import ProducrtsTable from "../components/ProductsTable";
import ProductsMobileList from "../components/ProductsMobileList";
import ProductsModal from "../components/ProductsModal";
import ProductConfirmDelete from "../components/ProductsConfirmDelete";

function ProductsPage(){
    const {products, loading, page, pageSize, total, keyword, setPage, setPageSize, setKeyword, reload, comboUnits, comboCategories, createProductApi, updateProductApi, deleteProductApi} = useProducts();
    const [editing, setEditing] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectItem, setSelectItem] = useState(null);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const {toast} = useToast();

    const requiredFields = ["code", "name", "unit_id", "category_id", "import_price", "sell_price", "is_vacxin"];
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
        const res = await deleteProductApi(selectItem.id);
        if(res.status === "success"){
            toast.success("Xóa sản phẩm thành công");
            setConfirmOpen(false);
            setSelectItem(null);
            reload();
        }else{
            toast.error("Xóa sản phẩm không thành công");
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
                await updateProductApi(editing.id, formData);
                toast.success("Cập nhật sản phẩm thành công");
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
                await createProductApi(formData);
                toast.success("Thêm sản phẩm thành công");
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
            <ProductsHeader
                keyword={keyword}
                onSearch={setKeyword}
                onCreate={handleCreate}
            />
            <div className="module-table desktop-only">
                <ProducrtsTable
                    data={products}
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
                <ProductsMobileList
                    data={products}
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
            <ProductsModal
                open={modalOpen}
                editing={editing}
                comboUnits={comboUnits}
                comboCategories={comboCategories}
                onClose={() => setModalOpen(false)}
                onSubmit={handleSubmit}
            />
            <ProductConfirmDelete
                open={confirmOpen}
                item={selectItem}
                onConfirm={handleConfirmDelete}
                onCancel={() => setConfirmOpen(false)}
            />
        </div>
    );
}

export default ProductsPage;