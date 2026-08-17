import { useState } from "react";
import Modal from "../../../common/Modal";
import SupplierForm from "./SupplierForm";

function SupplierModal({open, editing, onClose, onSubmit}){
    const [formData, setFormData] = useState(null);
    const handleSubmit = () => {
        if(!formData) return;
        onSubmit(formData);
    };
    return (
        <Modal
            open={open}
            title={editing ? "Sửa nhà cung cấp" : "Thêm mới nhà cung cấp"}
            onClose={onClose}
            footer={
                <>
                    <button className="btn btn-danger" onClick={onClose}>Hủy</button>
                    <button className="btn btn-primary" onClick={handleSubmit}>Lưu</button>
                </>
            }
            width="400px"
        >
            <SupplierForm data={editing} onChange={setFormData}/>
        </Modal>
    );
}

export default SupplierModal;