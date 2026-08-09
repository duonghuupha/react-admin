import "../examination.css";

import {useState, useEffect} from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../../context/ToastContext";

import ExaminationFilter from "../components/ExaminationFilter";
import ExaminationTable from "../components/ExaminationTable";

function ExaminationPages (){
    const {toast} = useToast();
    const  navigate = useNavigate();

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    const [showFilter, setShowFilter] = useState(false);

    useEffect(() => {
        const handleSize = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        window.addEventListener("resize", handleSize);
        return () => window.removeEventListener("resize", handleSize);
    }, []);

    const handleCreate = () => {
        navigate('/examination/create');
    }

    const handleSearch = () => {
        console.log("Search");
    }

    return (
        <div className="module-page">
            <div className="row">
                <div className="col-12 col-md-3">
                    <ExaminationFilter
                        onSearch={handleSearch}
                        onCreate={handleCreate}
                        isMobile={isMobile}
                    />
                </div>
                <div className="col-12 col-md-9">
                    <div className="module-table desktop-only">
                        <ExaminationTable
                            data={[]}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

 export default ExaminationPages;