import { useState } from "react";
import ConfirmDialog from "../../../common/ConfirmDialog";

function SellersConfirmDelete({open, item, onConfirm, onCancel}){
    const [selectedItem, setSelectedItem] = useState(null);
    const handleDelete = () => {
        setSelectedItem(item);
        onConfirm(selectedItem);
    }
    return (
        <ConfirmDialog
            open={open}
            title="Thông báo xác nhận"
            message={`Bạn có chắc muốn xóa hóa đơn "${item?.code}" của khách hàng "${item?.customer_name}" không?\nSau khi xóa số lượng kho sẽ hoàn lại và không thể khôi phục lại.`}
            confirmText="Đồng ý"
            onConfirm={handleDelete}
            onCancel={onCancel}
        />
    );
}

export default SellersConfirmDelete;