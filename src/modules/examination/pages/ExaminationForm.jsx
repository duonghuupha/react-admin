import "../examinationForm.css";
import {useState, useEffect, useRef} from "react";

import { useNavigate } from "react-router-dom";
import { useToast } from "../../../context/ToastContext";

import useExaminationForm from "../hooks/useExaminationForm";
import { toDisplayDate, todayDisplay } from "../../../utils/dateUtils";

import ExaminationFormLeft from "../commonForm/ExaminationFormLeft";
import ExaminationFormRight from "../commonForm/ExaminationFormRight";

function ExaminationForm(){
    const {dataService, setDataService, fetchDataService, comboCustomer, customerKeyword, setCustomerKeyword, createCustomerApi} = useExaminationForm();

    const generateImportCode = () => {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");
        const random = Math.random()
            .toString(36)
            .substring(2, 6)
            .toUpperCase();
        return `PK-${year}${month}${day}-${random}`;
    };

    const [form, setForm] = useState({
        code: generateImportCode(),
        customer_id: "",
        visit_date: todayDisplay(),
        weight: "",
        temperatur: "",
        vaccination_status: 0,
        deworming_status: 0,
        history: '',
        symptoms: '',
        clinical_exam: ''
    });

    const updateFormData = (field, value) => {
        setForm(prev => ({
            ...prev,
            [field]: value
        }));
    };

    //onsole.log(form);

    return (
        <div className="examination-form">
            <div className="row examination-form-row g-3">
                <div className="col-12 col-lg-9 examination-form-left">
                    <ExaminationFormLeft
                        formData={form}
                        comboCustomer={comboCustomer}
                        onSearch={setCustomerKeyword}
                        onChange={updateFormData}
                        onCreateCustomer={createCustomerApi}
                    />
                </div>
                <div className="col-12 col-lg-3 examination-form-right-col">
                    <ExaminationFormRight
                        dataService={dataService}
                    />
                </div>
            </div>
            <div className="examination-form-actions">
                <button type="button" className="btn btn-secondary">Hủy</button>
                <button type="button" className="btn btn-primary">Lưu phiếu khám</button>
            </div>
        </div>
    );
}

export default ExaminationForm;