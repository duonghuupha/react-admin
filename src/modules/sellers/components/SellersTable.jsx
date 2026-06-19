import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

function SellersTable({data, loading, page, pageSize, total, onDetail, onPageChange, onPageSizeChange}){
    const productColumns = [
        {key: "_index", title: "#", width: "5%"},
        {key: "code", title: "Mã hóa đơn", width: "15%"},
        {key: "created_at", title: "Thời gian", width: "10%"},
        {key: "customer_name", title: "Khách hàng", width: "20%"},
        {key: "total_amount", title: "Tổng tiền hàng", width: "10%"},
        {key: "discount_amount", title: "Giảm giá", width: "10%"},
        {key: "final_amount", title: "Tổng tiền sau giảm", width: "10%"},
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
                    <td className="text-center">{item.created_at}</td>
                    <td>{item.customer_name}</td>
                    <td className="text-right">{item.total_amount.toLocaleString('vi-VN')}</td>
                    <td className="text-right">{item.discount_amount.toLocaleString('vi-VN')}</td>
                    <td className="text-right">{item.final_amount.toLocaleString('vi-VN')}</td>
                    <td className="text-center">
                        <button className="btn btn-sm btn-success" onClick={() => onDetail(item)}>
                            <i className="bi bi-search"></i>
                            Chi tiết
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
