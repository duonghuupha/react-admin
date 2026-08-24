import {useState, useEffect} from "react";
import Modal from "../../../common/Modal";
import ReceiptsForm from "./ReceiptsForm";

function ReceiptsModal({open, editing, comboCustomer, customerDebt, fetchCustomerDebt, onSearch, onClose, onSubmit}){
    const [formData, setFormData] = useState(null);
    const handleSubmit = () => {
        if(!formData) return;
        onSubmit(formData);
    };
    return (
        <Modal
            open={open}
            title={editing ? "Sửa thông tin phiếu thu" : "Thêm mới phiếu thu"}
            onClose={onClose}
            footer={
                <>
                    <button className="btn btn-danger" onClick={onClose}>Hủy</button>
                    <button className="btn btn-primary" onClick={handleSubmit}>Lưu</button>
                </>
            }
            width="600px"
        >
            <ReceiptsForm data={editing} comboCustomer={comboCustomer} customerDebt={customerDebt} fetchCustomerDebt={fetchCustomerDebt} onSearch={onSearch} onChange={setFormData}/>
        </Modal>
    );
}

export default ReceiptsModal;