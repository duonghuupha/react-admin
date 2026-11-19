function PreviewHeader({ type, code, onClose }) {
    return (
        <div className="preview-header">
            <div>
                <small>
                    {type === "seller" ? "HÓA ĐƠN BÁN HÀNG" : "PHIẾU THU"}
                </small>
                <h4>{code || "—"}</h4>
            </div>
            <button type="button" aria-label="Đóng" onClick={onClose}>
                ×
            </button>
        </div>
    );
}

export default PreviewHeader;
