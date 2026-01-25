import ConfirmDialog from "../../../common/ConfirmDialog";

function ProductsConfirmDelete({open, item, onConfirm, onCancel}){
    return (
        <ConfirmDialog
            open={open}
            title="Thông báo xác nhận"
            message={`Bạn có chắc muốn xóa sản phẩm "${item?.name}" không`}
            confirmText="Đồng ý"
            onConfirm={onConfirm}
            onCancel={onCancel}
        />
    );
}

export default ProductsConfirmDelete;