import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

function ImportsTable({data, loading, page, pageSize, total, onEdit, onDelete, onPageChange, onPageSizeChange}){
    const productColumns = [
        {key: "_index", title: "#", width: "5%"},
        {key: "code", title: "Mã phiếu nhập", width: "15%"},
        {key: "nhacungcap_id", title: "Nhà cung cấp", width: "20%"},
        {key: "date_import", title: "Ngày nhập", width: "10%"},
        {key: "total_qty", title: "Tổng hàng", width: "10%"},
        {key: "total_price", title: "Tổng tiền", width: "10%"},
        {key: "ghi_chu", title: "Ghi chú", width: "10%"},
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
                    <td>{item.nhacungcap_id}</td>
                    <td className="text-center">{item.date_import}</td>
                    <td className="text-right">{item.total_qty.toLocaleString('vi-VN')}</td>
                    <td className="text-right">{item.total_price.toLocaleString('vi-VN')}</td>
                    <td className="text-left">{item.ghi_chu}</td>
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

export default ImportsTable;
