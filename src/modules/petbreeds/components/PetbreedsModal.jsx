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
            title={editing ? "Sửa giont thu cung" : "Thêm mới giong thu cung"}
            onClose={onClose}
            footer={
                <>
                    <button className="btn btn-danger" onClick={onClose}>Hủy</button>
                    <button className="btn btn-primary" onClick={handleSubmit}>Lưu</button>
                </>
            }
            width="600px"
        >
            <PetbreedsForm data={editing} onChange={setFormData}/>
        </Modal>
    );
}

export default PetbreedsModal;