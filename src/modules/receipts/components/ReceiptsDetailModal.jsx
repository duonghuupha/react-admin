import {useState, useEffect} from "react";
import Modal from "../../../common/Modal";
import ReceiptsDetail from "./ReceiptsDetail";


function ReceiptsDetailModal({open, item, OnClose}){
    return (
        <Modal
            open={open}
            title={"Chi tiết phiếu thu"}
            onClose={OnClose}
            footer={
                <>
                    <button className="btn btn-danger" onClick={OnClose}>Đóng</button>
                </>
            }
            width="600px"
        >
            <ReceiptsDetail item={item} />
        </Modal>
    );
}

export default ReceiptsDetailModal;