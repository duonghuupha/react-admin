import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

function SellersTable({data, loading, page, pageSize, total, onEdit, onDelete, onPageChange, onPageSizeChange}){
    const productColumns = [
        {key: "_index", title: "#", width: "5%"},
        {key: "code", title: "Mã hóa đơn", width: "15%"},
        {key: "customer_id", title: "Nhà cung cấp", width: "20%"},
        {key: "date_seller", title: "Ngày nhập", width: "10%"},
        {key: "total_qty", title: "Tổng hàng", width: "10%"},
        {key: "discount", title: "Giảm giá", width: "10%"},
        {key: "total_price", title: "Tổng tiền", width: "10%"},
        {key: "method", title: "Phương thức TT", width: "10%"},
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
                    <td>{item.customer_id}</td>
                    <td className="text-center">{item.date_seller}</td>
                    <td className="text-right">{item.total_qty.toLocaleString('vi-VN')}</td>
                    <td className="text-right">{item.discount.toLocaleString('vi-VN')}</td>
                    <td className="text-right">{item.total_price.toLocaleString('vi-VN')}</td>
                    <td className="text-left">{item.method}</td>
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

export default SellersTable;
