import { useState } from "react";
import ConfirmDialog from "../../../common/ConfirmDialog";

function CustomerConfirmDelete({open, item, onConfirm, onCancel}){
    const [selectedItem, setSelectedItem] = useState(null);
    const handleDelete = () => {
        setSelectedItem(item);
        onConfirm(selectedItem);
    }
    return (
        <ConfirmDialog
            open={open}
            title="Thông báo xác nhận"
            message={`Bạn có chắc muốn xóa thông tin khách hàng "${item?.title}" không`}
            confirmText="Đồng ý"
            onConfirm={handleDelete}
            onCancel={onCancel}
        />
    );
}

export default CustomerConfirmDelete;