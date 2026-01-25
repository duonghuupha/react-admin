import Modal from './Modal';

function ConfirmDialog({open, title = "Xác nhận", message, confirmText = "Đồng ý", cancelText = "Không đồng ý", onConfirm, onCancel}){
    if(!open) return null;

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
                    <button className='btn btn-danger' onClick={onConfirm}>
                        <i className='bi bi-trash'></i>
                        {confirmText}
                    </button>
                </>
            }
        >
            <div style={{padding: "16px"}}>
                <p style={{margin: 0, fontSize: 14}}>{message}</p>
            </div>
        </Modal>
    );
}

export default ConfirmDialog;