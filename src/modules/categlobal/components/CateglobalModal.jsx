import { useState } from "react";
import Modal from "../../../common/Modal";
import CateglobalForm from "./CateglobalForm";

function CateglobalModal ({open, editing, title_label, onClose, onSubmit}){
    const [formData, setFormData] = useState(null);
    const handleSubmit = () => {
        if(!formData) return;
        onSubmit(formData);
    }

    return (
        <Modal
            open={open}
            title={
                editing
                    ? (title_label === 0 ? "Sửa đơn vị tính" : "Sửa loại sản phẩm")
                    : (title_label === 0 ? "Thêm đơn vị tính" : "Thêm loại sản phẩm")
            }
            onClose={onClose}
            footer={
                <>
                    <button className="btn btn-danger" onClick={onClose}>Huy</button>
                    <button className="btn btn-primary" onClick={handleSubmit}>Luu</button>
                </>
            }
            width="400px"
        >
            <CateglobalForm data={editing} title_label={title_label} onChange={setFormData}/>        
        </Modal>
    );
}

export default CateglobalModal