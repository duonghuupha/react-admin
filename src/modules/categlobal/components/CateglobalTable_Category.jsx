import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

function CateglobalTable_Category ({data, loadding, page, pageSize, total, onEdit, onDelete, onPageChange, onPageSizeChange}){
    const unitsColumns = [
        {key: "_index", title: "#", width: "5%"},
        {key: "title", title: "Tên loại sản phẩm", width: "75%"},
        {key: "action", title: "Thao tác", width: "20%"}
    ];

    return(
        <DataTable
            columns={unitsColumns}
            data={data}
            loading={loadding}
            renderRow={(item, index) => (
                <>
                    <td className="text-center">
                        {(page - 1) * pageSize + index + 1}
                    </td>
                    <td>{item.name}</td>
                    <td className="text-center">
                        <button className="btn btn-sm btn-success" onClick={() => onEdit(item)}>
                            Sửa
                        </button>
                        &nbsp;
                        <button className="btn btn-sm btn-danger" onClick={() => onDelete(item)}>
                            Xóa
                        </button>
                    </td>
                </>
            )}
            pagination={
                <Pagination
                    page={page}
                    pageSize={pageSize}
                    total={total}
                    onPageChange={onPageChange}
                    onPageSizeChange={onPageSizeChange}
                />
            }   
        />
    );
}

export default CateglobalTable_Category;