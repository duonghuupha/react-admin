import "../examinationForm.css";
import {useState, useEffect, useRef} from "react";

import { useNavigate } from "react-router-dom";
import { useToast } from "../../../context/ToastContext";

import useExaminationForm from "../hooks/useExaminationForm";

import ExaminationFormLeft from "../commonForm/ExaminationFormLeft";
import ExaminationFormRight from "../commonForm/ExaminationFormRight";

function ExaminationForm(){
    const {dataService, setDataService, fetchDataService} = useExaminationForm();

    return (
        <div className="examination-form">
            <div className="row examination-form-row g-3">
                <div className="col-12 col-lg-9 examination-form-left">
                    <ExaminationFormLeft/>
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