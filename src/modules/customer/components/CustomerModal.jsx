import { useState } from "react";
import Modal from "../../../common/Modal";
import CustomerForm from "./CustomerForm";

function CustomerModal({open, editing, onClose, onSubmit}){
    const [formData, setFormData] = useState(null);
    const handleSubmit = () => {
        if(!formData) return;
        onSubmit(formData);
    };
    return (
        <Modal
            open={open}
            title={editing ? "Sửa thông tin khách hàng" : "Thêm mới thông tin khách hàng"}
            onClose={onClose}
            footer={
                <>
                    <button className="btn btn-danger" onClick={onClose}>Hủy</button>
                    <button className="btn btn-primary" onClick={handleSubmit}>Lưu</button>
                </>
            }
            width="600px"
        >
            <CustomerForm data={editing} onChange={setFormData}/>
        </Modal>
    );
}

export default CustomerModal;