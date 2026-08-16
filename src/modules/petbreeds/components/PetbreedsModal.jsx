import { useState } from "react";
import Modal from "../../../common/Modal";
import PetbreedsForm from "./PetbreedsForm";

function PetbreedsModal({open, editing, onClose, onSubmit}){
    const [formData, setFormData] = useState(null);
    const handleSubmit = () => {
        if(!formData) return;
        onSubmit(formData);
    };
    return (
        <Modal
            open={open}
            title={editing ? "Sửa giống thú cưng" : "Thêm mới giống thú cưng"}
            onClose={onClose}
            footer={
                <>
                    <button className="btn btn-danger" onClick={onClose}>Hủy</button>
                    <button className="btn btn-primary" onClick={handleSubmit}>Lưu</button>
                </>
            }
            width="400px"
        >
            <PetbreedsForm data={editing} onChange={setFormData}/>
        </Modal>
    );
}

export default PetbreedsModal;