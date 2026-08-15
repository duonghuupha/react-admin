import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

function PetbreedsTable({data, loading, page, pageSize, total, onEdit, onDelete, onPageChange, onPageSizeChange}){
    const productColumns = [
        {key: "_index", title: "#", width: "5%"},
        {key: "anem", title: "Tên giong thu cung", width: "20%"},
        {key: "species", title: "Loai vat", width: "10%"},
        {key: "status", title: "Trang thai", width: "10%"},
        {key: "created_at", title: "Ngay tao", width: "10%"},
        {key: "updated_at", title: "Cap nhat lan cuoi", width: "10%"},
        {key: "action", title: "Thao tác", width: "10%"}
    ]
    return (
        <DataTable
            columns={productColumns}
            data={data}
            loading={loading}
            renderRow={(item, index) =>(
                <>
                    <td className="text-center">
                        {(page - 1) * pageSize + index + 1}
                    </td>
                    <td>{item.name}</td>
                    <td className="text-center">{item.species}</td>
                    <td className="text-center">{item.status}</td>
                    <td className="text-right">{item.created_at}</td>
                    <td className="text-right">{item.updated_at}</td>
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

export default PetbreedsTable;
