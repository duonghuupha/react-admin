import {useState} from "react";
import CancelDialog from "../../../common/CancelDialog";

function ExpenseConfirmDelete({open, item, onConfirm, onCancel}){
    const [selectedItem, setSelectedItem] = useState(null);
    const handleDelete = () => {
        setSelectedItem(item);
        onConfirm(selectedItem);
    }
    return (
        <CancelDialog
            open={open}
            title="Hủy phiếu thu"
            message={`Bạn có chắc muốn hủy phiếu chi "${item?.code}" không`}
            onCancel={onCancel}
            onConfirm={(reason) => {
                onConfirm({id: item.id, reason});
            }}
        />
    );
}

export default ExpenseConfirmDelete;