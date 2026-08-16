import { useState } from "react";
import Modal from "../../../common/Modal";
import ServicesForm from "./ServicesForm";

function ServicesModal({open, editing, onClose, onSubmit}){
    const [formData, setFormData] = useState(null);
    const handleSubmit = () => {
        if(!formData) return;
        onSubmit(formData);
    };
    return (
        <Modal
            open={open}
            title={editing ? "Sửa dịch vụ" : "Thêm mới dịch vụ"}
            onClose={onClose}
            footer={
                <>
                    <button className="btn btn-danger" onClick={onClose}>Hủy</button>
                    <button className="btn btn-primary" onClick={handleSubmit}>Lưu</button>
                </>
            }
            width="600px"
        >
            <ServicesForm data={editing} onChange={setFormData}/>
        </Modal>
    );
}

export default ServicesModal;