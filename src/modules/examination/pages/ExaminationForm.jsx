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
                <div className="col-12 col-lg-3">
                    <ExaminationFormRight
                        dataService={dataService}
                    />
                </div>
            </div>
        </div>
    );
}

export default ExaminationForm;