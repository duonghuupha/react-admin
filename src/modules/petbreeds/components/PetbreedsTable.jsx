import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

function PetbreedsTable({data, loading, page, pageSize, total, onEdit, onDelete, onPageChange, onPageSizeChange}){
    const productColumns = [
        {key: "_index", title: "#", width: "5%"},
        {key: "anem", title: "Tên giống thú cưng", width: "20%"},
        {key: "species", title: "Loài vật", width: "10%"},
        {key: "status", title: "Trạng thái", width: "10%"},
        {key: "created_at", title: "Ngày tạo", width: "10%"},
        {key: "updated_at", title: "Cập nhật lần cuối", width: "10%"},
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
                    <td className="text-center">{item.species === 'dog' ? "Chó" : "Mèo"}</td>
                    <td className="text-center">{item.status === 1 ? "Hoạt động" : "Không hoạt động"}</td>
                    <td className="text-center">{item.created_at}</td>
                    <td className="text-center">{item.updated_at}</td>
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
