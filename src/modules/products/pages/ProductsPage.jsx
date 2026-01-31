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
            toast.success("Xoá sản phẩm thành công");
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
            const res = await updateProductApi(editing.id, formData);
            if(res.status === "success"){
                toast.success("Cập nhật sản phẩm thành công");
                reload();
                setModalOpen(false);
            }else{
                toast.error("Cập nhật sản phẩm không thành công");
                reload();
                setModalOpen(false)
            }
        }else{
            const res = await createProductApi(formData);
            if(res.status === "success"){
                toast.success("Thêm mới sản phẩm thành công");
                reload();
                setModalOpen(false);
            }else{
                toast.error("Thêm mới sản phẩm không thành công");
                reload();
                setModalOpen(false)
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
                    onEdit={handleEdit}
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