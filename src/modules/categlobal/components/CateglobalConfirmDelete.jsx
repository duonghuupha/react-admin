import { useState } from "react";
import ConfirmDialog from "../../../common/ConfirmDialog";

function CateglobalConfirmDelete({open, item, title_label, onConfirm, onCancel}){
    const [selectedItem, setSelectedItem] = useState(null);
    const handleDelete = () => {
        setSelectedItem(item);
        onConfirm(selectedItem);
    }
    return (
        <ConfirmDialog
            open={open}
            title="Thông báo xác nhận"
            message={`Bạn có chắc muốn xóa ${title_label === 0 ? 'don vi tinh' : 'loai san pham'} "${item?.name}" không?`}
            confirmText="Đồng ý"
            onConfirm={handleDelete}
            onCancel={onCancel}
        />
    );
}

export default CateglobalConfirmDelete;