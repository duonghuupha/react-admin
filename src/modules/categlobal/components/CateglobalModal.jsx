import { useState } from "react";
import Modal from "../../../common/Modal";
import CateglobalForm from "./CateglobalForm";

function CateglobalModal ({open, editing, onClose, onSubmit}){
    const [formData, setFormData] = useState(null);
    const handleSubmit = () => {
        if(!formData) return;
        onSubmit(formData);
    }

    return (
        <Modal
            open={open}
            title={editing ? "Sua don vi tinh" : "Them don vi tinh"}
            onClose={onClose}
            footer={
                <>
                    <button className="btn btn-danger" onClick={onclose}>Huy</button>
                    <button className="btn btn-primary" onClick={handleSubmit}>Luu</button>
                </>
            }
            width="400px"
        >
            <CateglobalForm data={editing} title_label="asdfasd" onChange={setFormData}/>        
        </Modal>
    );
}

export default CateglobalModal