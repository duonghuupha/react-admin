import { useState } from "react";
import Modal from "../../../common/Modal";
import ProductsForm from "./ProductsForm";
import {validateForm} from "../../../common/FormUtils";

function ProductsModal({open, editing, comboUnits, comboCategories, onClose, onSubmit}){
    const [formData, setFormData] = useState(null);
    const handleSubmit = () => {
        if(!formData) return;
        const ok = validateForm("products-form");
        if(!ok) return;
        onSubmit(formData);
    };
    return (
        <Modal
            open={open}
            title={editing ? "Sửa sản phẩm" : "Thêm mới sản phẩm"}
            onClose={onClose}
            footer={
                <>
                    <button className="btn btn-danger" onClick={onClose}>Hủy</button>
                    <button className="btn btn-primary" onClick={handleSubmit}>Lưu</button>
                </>
            }
            width="600px"
        >
            <ProductsForm data={editing} comboCategories={comboCategories} comboUnits={comboUnits} onChange={setFormData}/>
        </Modal>
    );
}

export default ProductsModal;