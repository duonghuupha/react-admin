import { useState } from "react";
import Modal from "../../../common/Modal";
import ExaminationFormCustomer from "./ExaminationFormCustomer";

function ExaminationCustomerModal({open, onClose, onSubmit}){
    const defaultForm = {
        name: "", phone: "", address: "", code: ""
    }
    const generateCode = () => {
        const randomNumber = Math.floor(100000 + Math.random() * 900000);
        return 'KH-'+randomNumber.toString();
    };
    const [customerForm, setCustomerForm] = useState({...defaultForm, code: generateCode()});

    const handleGenerateCode = () => {
        setCustomerForm(prev => ({
            ...prev,
            code: generateCode()
        }));
    };

    const handleSubmit = () => {
        if(!customerForm) return;
        onSubmit(customerForm);
    }

    return (
        <Modal
            open={open}
            title="Thêm mới thông tin khách hàng"
            onClose={onClose}
            footer={
                <>
                    <button className="btn btn-danger" onClick={onClose}>Hủy</button>
                    <button className="btn btn-primary" onClick={handleSubmit}>Lưu</button>
                </>
            }
            width="500px"
        >
            <ExaminationFormCustomer customerForm={customerForm} onChange={setCustomerForm} onGeneralCode={handleGenerateCode}/>
        </Modal>
    );
}

export default ExaminationCustomerModal;