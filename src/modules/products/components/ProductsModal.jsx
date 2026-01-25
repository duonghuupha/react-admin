import Modal from "../../../common/Modal";
import ProductsForm from "./ProductsForm";

function ProductsModal({open, editing, onClose, onSubmit}){
    return (
        <Modal
            open={open}
            title={editing ? "Sửa sản phẩm" : "Thêm mới sản phẩm"}
            onClose={onClose}
            footer={
                <>
                    <button className="btn btn-danger" onClick={onClose}>Hủy</button>
                    <button className="btn btn-primary" onClick={onSubmit}>Lưu</button>
                </>
            }
        >
            <ProductsForm data={editing}/>
        </Modal>
    );
}

export default ProductsModal;