import "../examination.css";
import {useState, useEffect, useRef} from "react";

import { useNavigate } from "react-router-dom";
import { useToast } from "../../../context/ToastContext";

import useExaminationForm from "../hooks/useExaminationForm";

import ExaminationFormLeft from "../commonForm/ExaminationFormLeft";

function ExaminationForm(){
    const {dataService, setDataService, fetchDataService} = useExaminationForm();

    return (
        <div className="examination-page">
            <div className="row">
                <div className="col-12 col-md-8">
                    <ExaminationFormLeft/>
                </div>
                <div className="col-12 col-md-4">
                    
                </div>
            </div>
        </div>
    );
}

export default ExaminationForm;