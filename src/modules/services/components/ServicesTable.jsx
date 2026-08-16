import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

function SerrvicesTable({data, loading, page, pageSize, total, onEdit, onDelete, onPageChange, onPageSizeChange}){
    const productColumns = [
        {key: "_index", title: "#", width: "5%"},
        {key: "code", title: "Mã dịch vụ", width: "15%"},
        {key: "title", title: "Tên dịch vụ", width: "20%"},
        {key: "type", title: "Loại dịch vụ", width: "10%"},
        {key: "price", title: "Giá dịch vụ", width: "10%"},
        {key: "duration", title: "Thời gian thực hiện", width: "10%"},
        {key: "status", title: "Trạng thái", width: "5%"},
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
                    <td className="text-center">{item.code}</td>
                    <td>{item.name}</td>
                    <td className="text-center">{item.type === 'medical' ? 'Khám chữa bệnh' : 'Spa Grooming'}</td>
                    <td className="text-right">{item.price.toLocaleString('vi-VN')}</td>
                    <td className="text-center">{item.duration + ' phút'}</td>
                    <td className="text-center">{item.status ? "Hoạt động" : "Không hoạt động"}</td>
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

export default SerrvicesTable;
