import { useState } from "react";
import ConfirmDialog from "../../../common/ConfirmDialog";

function PetbreedsConfirmDelete({open, item, onConfirm, onCancel}){
    const [selectedItem, setSelectedItem] = useState(null);
    const handleDelete = () => {
        setSelectedItem(item);
        onConfirm(selectedItem);
    }
    return (
        <ConfirmDialog
            open={open}
            title="Thông báo xác nhận"
            message={`Bạn có chắc muốn xóa giống thú cưng "${item?.name}" không`}
            confirmText="Đồng ý"
            onConfirm={handleDelete}
            onCancel={onCancel}
        />
    );
}

export default PetbreedsConfirmDelete;