import {useState} from "react";
import Modal from "../../../common/Modal";
import ExpensesForm from "./ExpensesForm";

function ExpensesModal({open, editing, comboSupplier, supplierDebt, fetchSupplierDebt, onClose, onSubmit}){
    const [formData, setFormData] = useState(null);
    const handleSubmit = () => {
        if(!formData) return;
        onSubmit(formData);
    };
    return (
        <Modal
            open={open}
            title={editing ? "Sửa thông tin phiếu chi" : "Thêm mới phiếu chi"}
            onClose={onClose}
            footer={
                <>
                    <button className="btn btn-danger" onClick={onClose}>Hủy</button>
                    <button className="btn btn-primary" onClick={handleSubmit}>Lưu</button>
                </>
            }
            width="600px"
        >
            <ExpensesForm data={editing} comboSupplier={comboSupplier} supplierDebt={supplierDebt} fetchSupplierDebt={fetchSupplierDebt} onChange={setFormData}/>
        </Modal>
    );
}

export default ExpensesModal;