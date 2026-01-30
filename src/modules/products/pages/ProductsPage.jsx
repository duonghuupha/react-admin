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
    const {products, loading, page, pageSize, total, keyword, setPage, setPageSize, setKeyword, reload, comboUnits, comboCategories} = useProducts();
    const [editing, setEditing] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectItem, setSelectItem] = useState(null);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const {toast} = useToast();

    console.log("comboUnits: ", comboUnits);
    console.log("comboCategories: ", comboCategories);

    const handleCreate = () => {
        setEditing(null);
        setModalOpen(true);
    };

    const handleEdit = (item) => {
        setEditing(item);
        setModalOpen(true);
        console.log(item);
    }

    const handleDeleteCLick = (item) => {
        setSelectItem(item);
        setConfirmOpen(true);
    }

    const handleConfirmDelete = async () => {
        try{
            toast.success("Xoá sản phẩm thành công");
            reload();
        }catch(e){
            toast.error("Xóa sản phẩm không thành công");
        }finally{
            setConfirmOpen(false);
            setSelectItem(null);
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
                onSubmit={() => {
                    setModalOpen(false);
                    reload();
                }}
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