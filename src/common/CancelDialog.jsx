import {useEffect, useState} from "react";
import Modal from "./Modal";
import { useToast } from "../context/ToastContext";

function CancelDialog({open, title = "Hủy chứng từ", message, confirmText = "Đồng ý", cancelText = "Không đồng ý", onConfirm, onCancel}){
    const [reason, setReason] = useState("");
    const {toast} = useToast();

    useEffect(() => {
        if(!open){
            setReason("");
        }
    }, [open]);

    if(!open) return null;

    const handleConfirm = () => {
        if(!reason.trim()){
            toast.error("Vui lòng nhập lý do hủy chứng từ");
            return;
        }
        onConfirm(reason.trim());
    };

    return (
        <Modal
            open={open}
            title={title}
            onClose={onCancel}
            width={420}
            footer={
                <>
                    <button className='btn btn-secondary' onClick={onCancel}>
                        <i className='bi bi-x'></i>
                        {cancelText}
                    </button>
                    <button className='btn btn-danger' onClick={handleConfirm}>
                        <i className='bi bi-trash'></i>
                        {confirmText}
                    </button>
                </>
            }
        >
            <div>
                <p className="mb-3" style={{margin: 0, fontSize: 14}}>{message}</p>
                <div className="mb-2">
                    <label className="form-label fw-bold">
                        Lý do hủy <span className="text-danger">*</span>    
                    </label>
                    <textarea
                        className="form-control"
                        rows={4}
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="Nhập lý do hủy chứng từ"
                        style={{width: "100%", padding: "8px", fontSize: "14px", borderRadius: "4px", border: "1px solid #ccc", resize: "none"}}
                    />
                </div>
                
            </div>
        </Modal>
    );
}

export default CancelDialog;